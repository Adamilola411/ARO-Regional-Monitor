const axios = require('axios');

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK;
const ARO_AUTH_TOKEN = process.env.ARO_AUTH_TOKEN; 
const ARO_API_URL = "https://api.aro.network/v1/explorer/stats"; 

async function fetchAroData() {
    try {
        console.log("Initiating request with Bearer Token...");

        const response = await axios.get(ARO_API_URL, {
            headers: {
                'Authorization': `Bearer ${ARO_AUTH_TOKEN}`,
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            timeout: 10000
        });

        const data = response.data;
        const totalNodes = data.total_active_nodes || "Updating...";
        const regions = data.regional_distribution || {};

        let regionList = "";
        for (const [name, count] of Object.entries(regions)) {
            regionList += `🚩 **${name}**: ${count.toLocaleString()} nodes\n`;
        }

        const embed = {
            title: "🌍 ARO Network | Live Node Stats",
            color: 2127088,
            description: `Total Active Nodes: **${totalNodes.toLocaleString()}**`,
            fields: [{ name: "📍 Regional Distribution", value: regionList || "Data pending..." }],
            footer: { text: "Authorized via Node Token | Next sync in 10m" },
            timestamp: new Date()
        };

        await axios.post(DISCORD_WEBHOOK, { embeds: [embed] });
        console.log("Success: Discord notified.");

    } catch (error) {
        console.error("Fetch failed:", error.message);
        
        // Error notification to Discord
        await axios.post(DISCORD_WEBHOOK, { 
            content: `⚠️ **Monitor Alert:** API access failed. Your token may have expired. (Error: ${error.message})` 
        });
    }
}

fetchAroData();
