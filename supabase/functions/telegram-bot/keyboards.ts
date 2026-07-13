import { InlineKeyboard } from "https://deno.land/x/grammy/mod.ts";
import { products } from "./data.ts";

export function mainMenu(): InlineKeyboard {
  return new InlineKeyboard()
    .text("🛒 Order", "action_order").row()
    .text("📦 Order History", "action_history").row()
    .text("📊 Total Bundles", "action_totals").row()
    .text("🔁 Repeat Last Order", "action_repeat").row()
    .text("💰 Price List", "action_prices").row()
    .text("☎ Contact Sales", "action_contact");
}

export function sizeKeyboard(): InlineKeyboard {
  const kb = new InlineKeyboard();
  for (const p of products) {
    kb.text(p.size, `size_${p.size}`).row();
  }
  return kb;
}

export function confirmKeyboard(): InlineKeyboard {
  return new InlineKeyboard()
    .text("✅ Confirm", "confirm_yes")
    .text("❌ Cancel", "confirm_no");
}

export function repeatKeyboard(): InlineKeyboard {
  return new InlineKeyboard()
    .text("Yes", "repeat_yes")
    .text("Cancel", "repeat_no");
}
