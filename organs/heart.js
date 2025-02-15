const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const token = require("./token.json");

const bot = new Client({ intents: [
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.GuildBans,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildPresences,
	GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.MessageContent,
] });

const L = require("./bones.js");
bot.once("ready", () => {
    L.Install(bot, EmbedBuilder);
});

bot.login(token.TOKEN);