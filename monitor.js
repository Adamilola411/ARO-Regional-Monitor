const axios = require('axios');

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK;
// Note: This URL represents the public ARO Explorer data endpoint
const ARO_API_URL = "https://api.aro.network/v1/explorer/stats"; 

async function fetchAndNotify() {
    try {
        // Fetch global node data
        const response = await axios.get(ARO_API_URL);
        const data = response.data;

        // Extracting regional distribution (S2 Data Structure)
        const regions = data.regional_distribution || {};
        const totalNodes = data.total_active_nodes || "N/A";

        let regionText = "";
        for (const [country, count] of Object.entries(regions)) {
            regionText += `🚩 **${country}**: ${count.toLocaleString()} nodes\n`;
        }

        const payload = {
            username: "ARO Regional Bot",
            embeds: [{
                title: "🌍 ARO Network | Global Distribution Update",
                color: 2127088, // ARO Blue
                description: `Current Total Nodes: **${totalNodes.toLocaleString()}**`,
                fields: [
                    {
                        name: "📍 Active Regions",
                        value: regionText || "No regional data available at this moment."
                    }
                ],
                footer: { text: "Update Schedule: 7, 17, 27, 37, 47, 57 past the hour" },
                timestamp: new Date()
            }]
        };

        await axios.post(DISCORD_WEBHOOK, payload);
        console.log("Notification sent successfully.");
    } catch (error) {
        console.error("Error fetching ARO data:", error.message);
        // Optional: Notify Discord of the error
        await axios.post(DISCORD_WEBHOOK, { content: "⚠️ **ARO Monitor Error:** Unable to reach Explorer API." });
    }
}

fetchAndNotify();
