# 📊 ARO Network Regional Node Monitor

A lightweight, automated notification tool designed for the **ARO Network** (Testnet S2). This tool ensures you stay updated on the global expansion of the edge-cloud network by delivering regional node counts directly to your Discord.

## ⚡ How it Works
This tool uses **GitHub Actions** to trigger a script every 10 minutes at specific offsets (**:07, :17, :27, :37, :47, :57**). 
1. **Fetch:** It queries the @AroNetwork public explorer data.
2. **Analyze:** It parses the regional distribution and total active nodes.
3. **Notify:** It sends a formatted "Embed" alert to your Discord Webhook.

## 🛠️ Features
- **Precise Timing:** Uses a 7-minute offset to avoid GitHub Action congestion.
- **Rich Notifications:** Uses Discord Embeds for a clean, professional look.
- **Zero Cost:** Hosted entirely on GitHub's free tier.
- **Privacy:** Designed to work in a private repository using GitHub Secrets.

## 🚀 Setup Instructions

### 1. Prepare your Discord
1. Open your Discord server and navigate to a channel.
2. Go to **Channel Settings** > **Integrations** > **Webhooks**.
3. Create a **New Webhook**, name it "ARO Monitor", and **Copy Webhook URL**.

### 2. Configure GitHub Secrets
To keep your Webhook private, do not put it in the code.
1. In your GitHub repo, go to **Settings** > **Secrets and variables** > **Actions**.
2. Click **New repository secret**.
3. Name: `DISCORD_WEBHOOK`
4. Value: (Paste your Discord URL here).

### 3. File Structure
Ensure your repository contains these 3 files:
- `monitor.js`: The JavaScript logic to fetch and push data.
- `package.json`: Project dependencies (Axios).
- `.github/workflows/aro_cron.yml`: The automation schedule.

## 🕒 Monitoring Schedule
The tool is programmed to run at these exact minutes past every hour:
`07 | 17 | 27 | 37 | 47 | 57`

## 📊 Sample Alert
> **🌍 ARO Network | Global Distribution Update**
> Total Active Nodes: **152,400**
> 
> **📍 Active Regions**
> 🚩 **United States**: 42,100 nodes
> 🚩 **Vietnam**: 31,500 nodes
> 🚩 **Nigeria**: 15,200 nodes

---
*Disclaimer: This is a community-contributed tool and is not an official @AroNetwork product. It is intended for individual monitoring during the Testnet S2 phase.*
