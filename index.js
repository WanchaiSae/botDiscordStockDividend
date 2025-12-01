import { Client, Events, GatewayIntentBits } from "discord.js";
import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

import "dotenv/config";

const TOKEN = process.env.token;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  // Welcome to Wanqiang BOT
  if (interaction.commandName === "hello") {
    await interaction.reply("Hello you too");
  }

  // search stock market in US

  const ticker = interaction.options.getString("ticker").toUpperCase();

  try {
    const quote = await yahooFinance.quote(ticker);

    const { regularMarketPrice, longName, dividendYield } = quote;

    if (!regularMarketPrice) {
      await interaction.reply(`❌ ไม่พบข้อมูลหุ้นสำหรับ **${ticker}**`);
    }

    let displayDividend;
    if (dividendYield == undefined) {
      displayDividend = "**ไม่จ่ายปันผล**";
    } else {
      displayDividend = `จ่ายปันผล **${dividendYield}%** ต่อปี`;
    }

    await interaction.reply(
      `ชื่อเต็มของหุ้น **${longName}**💰 ราคาหุ้นปัจจุบัน **$${regularMarketPrice}** ${displayDividend}`
    );
  } catch (error) {
    console.error(`เกิดข้อผิดพลาดในการดึงข้อมูลหุ้น ${ticker}:`, error);
    await interaction.reply(
      `🚨 เกิดข้อผิดพลาดในการประมวลผลคำสั่งสำหรับ **${ticker}**`
    );
  }
});

client.login(TOKEN);
