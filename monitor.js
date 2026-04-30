const axios = require('axios');

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK;
// Use the official public dashboard/explorer URL
const ARO_DASHBOARD_URL = "https://dashboard.aro.network/"; 

async function checkNetworkHealth() {
    try {
        console.log("Checking ARO Network connectivity...");
        
        // Measure how long the network takes to respond
        const startTime = Date.now();
        const response = await axios.get(ARO_DASHBOARD_URL, { timeout: 10000 });
        const duration = Date.now() - startTime;

        const isOnline = response.status === 200;

        const embed = {
            title: isOnline ? "🟢 ARO Network: ONLINE" : "🔴 ARO Network: ISSUE",
            color: isOnline ? 3066993 : 15158332,
            description: isOnline 
                ? "The ARO Dashboard and Explorer are currently reachable." 
                : "The ARO Dashboard is responding with an error.",
            fields: [
                { name: "Response Time", value: `${duration}ms`, inline: true },
                { name: "Phase", value: "Testnet S2", inline: true },
                { name: "Notice", value: "Monitoring via Public Web Status (API restricted)." }
            ],
            footer: { text: "Self-Healing Heartbeat" },
            timestamp: new Date()
        };

        await axios.post(DISCORD_WEBHOOK, { embeds: [embed] });
        console.log(`Health check complete. Status: ${response.status}`);

    } catch (error) {
        console.error("Health check failed:", error.message);
        
        await axios.post(DISCORD_WEBHOOK, { 
            content: "🚨 **ARO Monitor Alert:** The Network Dashboard is currently unreachable from GitHub. This could indicate a local network block or ARO maintenance." 
        });
    }
}

checkNetworkHealth();
