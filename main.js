require("dotenv").config();
const { Telegraf } = require("telegraf");
const token = process.env.TELEGRAM_TOKEN;
const bot = new Telegraf(token);

// Merespons perintah /start
bot.start((ctx) => ctx.reply("Halo! Selamat datang."));

// Merespons perintah /help
bot.help((ctx) =>
  ctx.reply("Kirim pesan apa saja, dan saya akan membalasnya."),
);

// Merespons pesan teks 'hai'
bot.hears("hai", (ctx) => ctx.reply("Hai juga!"));

// Merespons stiker
bot.on("sticker", (ctx) => ctx.reply("👍 Stiker yang bagus!"));

// Menjalankan bot
bot.launch();

console.log("Bot sedang berjalan...");

// Enable graceful stop
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
