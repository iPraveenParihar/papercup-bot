import { products } from "./data.ts";
import { BotContext } from "./types.ts";
import {
  mainMenu,
  sizeKeyboard,
  confirmKeyboard,
  repeatKeyboard,
} from "./keyboards.ts";
import {
  getCustomerName,
  createOrder,
  getOrderHistory,
  getLastOrder,
  getTotalBundles,
  getGrandTotal,
} from "./services.ts";

function userId(ctx: BotContext): number {
  return ctx.from!.id;
}

export async function handleStart(ctx: BotContext) {
  const name = getCustomerName(userId(ctx));
  ctx.session = { step: "idle" };
  await ctx.reply(`👋 Welcome ${name}\n\nChoose an option`, {
    reply_markup: mainMenu(),
  });
}

export async function handleHelp(ctx: BotContext) {
  await ctx.reply(
    "Available commands:\n\n" +
      "/start - Main menu\n" +
      "/help - Show this help\n" +
      "/cancel - Cancel current operation"
  );
}

export async function handleCancel(ctx: BotContext) {
  ctx.session = { step: "idle" };
  await ctx.reply("Cancelled. Returning to main menu.", {
    reply_markup: mainMenu(),
  });
}

export async function handleOrder(ctx: BotContext) {
  ctx.session.step = "awaiting_size";
  await ctx.reply("Choose cup size", { reply_markup: sizeKeyboard() });
}

export async function handleSizeSelection(ctx: BotContext, size: string) {
  const product = products.find((p) => p.size === size);
  if (!product) {
    await ctx.reply("Invalid size. Please choose again.", {
      reply_markup: sizeKeyboard(),
    });
    return;
  }

  ctx.session.selectedProduct = product;
  ctx.session.step = "awaiting_quantity";
  await ctx.reply(`Selected: ${product.size}\n\nEnter number of bundles`);
}

export async function handleQuantityInput(ctx: BotContext, text: string) {
  const quantity = parseInt(text, 10);
  if (isNaN(quantity) || quantity <= 0) {
    await ctx.reply("Please enter a valid number of bundles (e.g. 10)");
    return;
  }

  ctx.session.quantity = quantity;
  ctx.session.step = "awaiting_confirm";

  const product = ctx.session.selectedProduct!;
  const total = product.pricePerBundle * quantity;

  await ctx.reply(
    `📋 Order Summary\n\n` +
      `Product\n${product.size}\n\n` +
      `Bundles\n${quantity}\n\n` +
      `Price\n₹${product.pricePerBundle}\n\n` +
      `Total\n₹${total}\n\n` +
      `Confirm?`,
    { reply_markup: confirmKeyboard() }
  );
}

export async function handleConfirm(ctx: BotContext) {
  const order = createOrder(
    userId(ctx),
    ctx.session.selectedProduct!,
    ctx.session.quantity!
  );
  ctx.session = { step: "idle" };

  await ctx.reply(
    `✅ Order Confirmed\n\n` +
      `Order Number\n${order.orderNumber}\n\n` +
      `${order.product.size}\n${order.bundles} Bundles\n\n` +
      `Amount\n₹${order.total}\n\n` +
      `Status\n${order.status}`
  );
}

export async function handleConfirmCancel(ctx: BotContext) {
  ctx.session = { step: "idle" };
  await ctx.reply("Order cancelled.", { reply_markup: mainMenu() });
}

export async function handleHistory(ctx: BotContext) {
  const history = getOrderHistory(userId(ctx));

  if (history.length === 0) {
    await ctx.reply("No orders found.", { reply_markup: mainMenu() });
    return;
  }

  const lines = history.map(
    (o) =>
      `${o.orderNumber}\n${o.product.size}\n${o.bundles} Bundles\n₹${o.total}\n${o.status}`
  );

  await ctx.reply(
    `📦 Order History\n\n${lines.join("\n\n────────────────\n\n")}`,
    { reply_markup: mainMenu() }
  );
}

export async function handleTotals(ctx: BotContext) {
  const totals = getTotalBundles(userId(ctx));
  const grand = getGrandTotal(userId(ctx));

  if (totals.length === 0) {
    await ctx.reply("No orders found.", { reply_markup: mainMenu() });
    return;
  }

  const lines = totals.map((t) => `${t.size}\n${t.bundles} Bundles`);

  await ctx.reply(
    `📊 Total Bundles\n\n${lines.join("\n\n")}\n\n────────────────\n\nGrand Total\n${grand} Bundles`,
    { reply_markup: mainMenu() }
  );
}

export async function handleRepeat(ctx: BotContext) {
  const last = getLastOrder(userId(ctx));

  if (!last) {
    await ctx.reply("No previous orders found.", { reply_markup: mainMenu() });
    return;
  }

  ctx.session.step = "awaiting_repeat_confirm";
  ctx.session.selectedProduct = last.product;
  ctx.session.quantity = last.bundles;

  await ctx.reply(
    `🔁 Last Order\n\n` +
      `${last.product.size}\n${last.bundles} Bundles\n₹${last.total}\n\n` +
      `Repeat this order?`,
    { reply_markup: repeatKeyboard() }
  );
}

export async function handleRepeatConfirm(ctx: BotContext) {
  const order = createOrder(
    userId(ctx),
    ctx.session.selectedProduct!,
    ctx.session.quantity!
  );
  ctx.session = { step: "idle" };

  await ctx.reply(
    `✅ Order Confirmed\n\n` +
      `Order Number\n${order.orderNumber}\n\n` +
      `${order.product.size}\n${order.bundles} Bundles\n\n` +
      `Amount\n₹${order.total}\n\n` +
      `Status\n${order.status}`
  );
}

export async function handleRepeatCancel(ctx: BotContext) {
  ctx.session = { step: "idle" };
  await ctx.reply("Cancelled.", { reply_markup: mainMenu() });
}

export async function handlePrices(ctx: BotContext) {
  const lines = products.map((p) => `${p.size}\n₹${p.pricePerBundle}`);
  await ctx.reply(`💰 Price List\n\n${lines.join("\n\n")}`, {
    reply_markup: mainMenu(),
  });
}

export async function handleContact(ctx: BotContext) {
  await ctx.reply(
    `☎ PP Paper Cups\n\n` +
      `Phone\n+91 9876543210\n\n` +
      `WhatsApp\n+91 9876543210\n\n` +
      `Working Hours\n9 AM - 6 PM`,
    { reply_markup: mainMenu() }
  );
}

export async function handleUnexpectedMessage(ctx: BotContext) {
  if (ctx.session.step === "awaiting_quantity") {
    await ctx.reply("Please enter a valid number of bundles (e.g. 10)");
    return;
  }

  await ctx.reply("I didn't understand that. Please use the menu.", {
    reply_markup: mainMenu(),
  });
}
