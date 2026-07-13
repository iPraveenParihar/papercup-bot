import { Telegraf } from "telegraf";
import { getConversation } from "./data";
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
} from "./handlers";

export function createBot(token: string): Telegraf {
  const bot = new Telegraf(token);

  // Commands
  bot.command("start", handleStart);
  bot.command("help", handleHelp);
  bot.command("cancel", handleCancel);

  // Main menu actions
  bot.action("action_order", async (ctx) => {
    await ctx.answerCbQuery();
    await handleOrder(ctx);
  });

  bot.action("action_history", async (ctx) => {
    await ctx.answerCbQuery();
    await handleHistory(ctx);
  });

  bot.action("action_totals", async (ctx) => {
    await ctx.answerCbQuery();
    await handleTotals(ctx);
  });

  bot.action("action_repeat", async (ctx) => {
    await ctx.answerCbQuery();
    await handleRepeat(ctx);
  });

  bot.action("action_prices", async (ctx) => {
    await ctx.answerCbQuery();
    await handlePrices(ctx);
  });

  bot.action("action_contact", async (ctx) => {
    await ctx.answerCbQuery();
    await handleContact(ctx);
  });

  // Size selection
  bot.action(/^size_(.+)$/, async (ctx) => {
    await ctx.answerCbQuery();
    await handleSizeSelection(ctx, ctx.match[1]);
  });

  // Order confirmation
  bot.action("confirm_yes", async (ctx) => {
    await ctx.answerCbQuery();
    await handleConfirm(ctx);
  });

  bot.action("confirm_no", async (ctx) => {
    await ctx.answerCbQuery();
    await handleConfirmCancel(ctx);
  });

  // Repeat confirmation
  bot.action("repeat_yes", async (ctx) => {
    await ctx.answerCbQuery();
    await handleRepeatConfirm(ctx);
  });

  bot.action("repeat_no", async (ctx) => {
    await ctx.answerCbQuery();
    await handleRepeatCancel(ctx);
  });

  // Text messages (for quantity input and unexpected messages)
  bot.on("text", async (ctx) => {
    const conv = getConversation(ctx.from.id);

    if (conv.step === "awaiting_quantity") {
      await handleQuantityInput(ctx, ctx.message.text);
      return;
    }

    await handleUnexpectedMessage(ctx);
  });

  return bot;
}
