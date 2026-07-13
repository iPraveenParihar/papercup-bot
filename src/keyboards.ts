import { Markup } from "telegraf";
import { products } from "./data";

export function mainMenu() {
  return Markup.inlineKeyboard([
    [Markup.button.callback("🛒 Order", "action_order")],
    [Markup.button.callback("📦 Order History", "action_history")],
    [Markup.button.callback("📊 Total Bundles", "action_totals")],
    [Markup.button.callback("🔁 Repeat Last Order", "action_repeat")],
    [Markup.button.callback("💰 Price List", "action_prices")],
    [Markup.button.callback("☎ Contact Sales", "action_contact")],
  ]);
}

export function sizeKeyboard() {
  return Markup.inlineKeyboard(
    products.map((p) => [Markup.button.callback(p.size, `size_${p.size}`)])
  );
}

export function confirmKeyboard() {
  return Markup.inlineKeyboard([
    Markup.button.callback("✅ Confirm", "confirm_yes"),
    Markup.button.callback("❌ Cancel", "confirm_no"),
  ]);
}

export function repeatKeyboard() {
  return Markup.inlineKeyboard([
    Markup.button.callback("Yes", "repeat_yes"),
    Markup.button.callback("Cancel", "repeat_no"),
  ]);
}
