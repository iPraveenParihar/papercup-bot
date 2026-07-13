import { Customer, Product, Order, ConversationState } from "./types.ts";

export const products: Product[] = [
  { size: "80 ml", pricePerBundle: 40 },
  { size: "150 ml", pricePerBundle: 55 },
  { size: "200 ml", pricePerBundle: 70 },
  { size: "300 ml", pricePerBundle: 95 },
];

export const customers: Customer[] = [
  { telegramId: 111111, name: "Raj Tea Stall", address: "Whitefield" },
  { telegramId: 222222, name: "Anand Bakery", address: "KR Puram" },
  { telegramId: 333333, name: "City Juice Center", address: "Marathahalli" },
];

export const orders: Order[] = [
  {
    orderNumber: "PP0001",
    customerId: 111111,
    product: products[1],
    bundles: 20,
    total: 1100,
    status: "Delivered",
    createdAt: new Date("2026-07-10"),
  },
  {
    orderNumber: "PP0002",
    customerId: 111111,
    product: products[0],
    bundles: 15,
    total: 600,
    status: "Delivered",
    createdAt: new Date("2026-07-11"),
  },
  {
    orderNumber: "PP0003",
    customerId: 222222,
    product: products[2],
    bundles: 10,
    total: 700,
    status: "Pending",
    createdAt: new Date("2026-07-12"),
  },
  {
    orderNumber: "PP0004",
    customerId: 333333,
    product: products[3],
    bundles: 5,
    total: 475,
    status: "Delivered",
    createdAt: new Date("2026-07-09"),
  },
];

let orderCounter = 4;

export function nextOrderNumber(): string {
  orderCounter++;
  return `PP${String(orderCounter).padStart(4, "0")}`;
}

export const conversations = new Map<number, ConversationState>();

export function getConversation(userId: number): ConversationState {
  if (!conversations.has(userId)) {
    conversations.set(userId, { step: "idle" });
  }
  return conversations.get(userId)!;
}

export function resetConversation(userId: number): void {
  conversations.set(userId, { step: "idle" });
}
