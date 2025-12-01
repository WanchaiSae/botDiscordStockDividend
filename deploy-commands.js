import { ApplicationCommandOptionType, REST, Routes } from "discord.js";
import "dotenv/config";

const TOKEN = process.env.token;
const CLIENT_ID = process.env.client_id;

const commands = [
  {
    name: "hello",
    description: "Welcome to Wanqiang BOT.",
  },
  {
    name: "stock",
    description: "Show currently price on market.",
    options: [
      {
        name: "ticker",
        description: "ชื่อย่อหุ้น (เช่น AAPL, MSFT, GOOGL)",
        type: ApplicationCommandOptionType.String,
        require: true,
      },
    ],
  },
];

const rest = new REST({ version: "10" }).setToken(TOKEN);

try {
  console.log("Started refreshing application (/) commands.");

  await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });

  console.log("Successfully reloaded application (/) commands.");
} catch (error) {
  console.error(error);
}
