import { createBot } from "./bot";

const token = process.env.BOT_TOKEN;

if (!token) {
  console.error("BOT_TOKEN environment variable is required.");
  console.error("Usage: BOT_TOKEN=your-token pnpm dev");
  process.exit(1);
}

const bot = createBot(token);

bot.launch().then(() => {
  console.log("PP Paper Cups Bot is running...");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
