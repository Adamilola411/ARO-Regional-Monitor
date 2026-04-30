const axios = require('axios');

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK;
const ARO_AUTH_TOKEN = process.env.ARO_AUTH_TOKEN; 
const ARO_API_URL = "https://api.aro.network/v1/explorer/stats"; 

async function fetchAroData() {
    try {
        console.log("Connecting to ARO Network...");

        const response = await axios.get(ARO_API_URL, {
            headers: {
                'Authorization': `Bearer ${ARO_AUTH_TOKEN}`,
                // These 3 headers make GitHub look like a real Chrome browser
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'application/json, text/plain, */*',
                'Origin': 'https://dashboard.aro.network',
                'Referer': 'https://dashboard.aro.network/'
            },
            timeout: 15000 // Increased timeout for slower network responses
        });

        const data = response.data;
        // Adjusted for Testnet S2 data structure
        const totalNodes = data.total_active_nodes || data.global_stats?.total_nodes || "Active";
        const regions = data.regional_distribution || data.geo_stats || {};

        let regionList = "";
        for (const [name, count] of Object.entries(regions)) {
            regionList += `🚩 **${name}**: ${count.toLocaleString()} nodes\n`;
        }

        const embed = {
            title: "🌍 ARO Network | Live Node Stats",
            color: 2127088,
            description: `Total Active Nodes: **${totalNodes.toLocaleString()}**`,
            fields: [{ name: "📍 Regional Distribution", value: regionList || "Data Syncing..." }],
            footer: { text: "Authorized via Node Token | Testnet S2" },
            timestamp: new Date()
        };

        await axios.post(DISCORD_WEBHOOK, { embeds: [embed] });
        console.log("Update sent to Discord.");

    } catch (error) {
        // If it still fails, send a detailed error to Discord to help us debug
        let errorMsg = error.response ? `Status ${error.response.status}: ${JSON.stringify(error.response.data)}` : error.message;
        
        await axios.post(DISCORD_WEBHOOK, { 
            content: `⚠️ **Monitor Alert:** API unreachable. \n**Error:** \`${errorMsg}\` \n*Hint: Check if your token in GitHub Secrets is still valid.*` 
        });
    }
}

fetchAroData();
