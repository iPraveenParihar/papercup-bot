import { Context, SessionFlavor } from "https://deno.land/x/grammy/mod.ts";

export interface Product {
  size: string;
  pricePerBundle: number;
}

export interface Customer {
  telegramId: number;
  name: string;
  address: string;
}

export interface Order {
  orderNumber: string;
  customerId: number;
  product: Product;
  bundles: number;
  total: number;
  status: "Pending" | "Delivered";
  createdAt: Date;
}

export type ConversationStep =
  | "idle"
  | "awaiting_size"
  | "awaiting_quantity"
  | "awaiting_confirm"
  | "awaiting_repeat_confirm";

export interface SessionData {
  step: ConversationStep;
  selectedProduct?: Product;
  quantity?: number;
}

export type BotContext = Context & SessionFlavor<SessionData>;
