import { Bot } from "https://deno.land/x/grammy/mod.ts";
import { getConversation } from "./data.ts";
import {
  handleStart,
  handleHelp,
  handleCancel,
  handleOrder,
  handleSizeSelection,
  handleQuantityInput,
  handleConfirm,
  handleConfirmCancel,
  handleHistory,
  handleTotals,
  handleRepeat,
  handleRepeatConfirm,
  handleRepeatCancel,
  handlePrices,
  handleContact,
  handleUnexpectedMessage,
} from "./handlers.ts";

const token = Deno.env.get("BOT_TOKEN") || "";
export const bot = new Bot(token);

// Commands
bot.command("start", handleStart);
bot.command("help", handleHelp);
bot.command("cancel", handleCancel);

// Main menu actions
bot.callbackQuery("action_order", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleOrder(ctx);
});

bot.callbackQuery("action_history", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleHistory(ctx);
});

bot.callbackQuery("action_totals", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleTotals(ctx);
});

bot.callbackQuery("action_repeat", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleRepeat(ctx);
});

bot.callbackQuery("action_prices", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handlePrices(ctx);
});

bot.callbackQuery("action_contact", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleContact(ctx);
});

// Size selection
bot.callbackQuery(/^size_(.+)$/, async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleSizeSelection(ctx, ctx.match[1]);
});

// Order confirmation
bot.callbackQuery("confirm_yes", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleConfirm(ctx);
});

bot.callbackQuery("confirm_no", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleConfirmCancel(ctx);
});

// Repeat confirmation
bot.callbackQuery("repeat_yes", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleRepeatConfirm(ctx);
});

bot.callbackQuery("repeat_no", async (ctx) => {
  await ctx.answerCallbackQuery();
  await handleRepeatCancel(ctx);
});

// Text messages
bot.on("message:text", async (ctx) => {
  const conv = getConversation(ctx.from.id);

  if (conv.step === "awaiting_quantity") {
    await handleQuantityInput(ctx, ctx.message.text);
    return;
  }

  await handleUnexpectedMessage(ctx);
});
