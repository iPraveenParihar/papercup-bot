import { Order, Product } from "./types.ts";
import { orders, customers, nextOrderNumber } from "./data.ts";

export function findCustomer(telegramId: number) {
  return customers.find((c) => c.telegramId === telegramId);
}

export function getCustomerName(telegramId: number): string {
  const customer = findCustomer(telegramId);
  return customer ? customer.name : "Customer";
}

export function createOrder(customerId: number, product: Product, bundles: number): Order {
  const order: Order = {
    orderNumber: nextOrderNumber(),
    customerId,
    product,
    bundles,
    total: product.pricePerBundle * bundles,
    status: "Pending",
    createdAt: new Date(),
  };
  orders.push(order);
  return order;
}

export function getOrderHistory(customerId: number): Order[] {
  return orders
    .filter((o) => o.customerId === customerId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getLastOrder(customerId: number): Order | undefined {
  const history = getOrderHistory(customerId);
  return history[0];
}

export function getTotalBundles(customerId: number): { size: string; bundles: number }[] {
  const customerOrders = orders.filter((o) => o.customerId === customerId);
  const totals = new Map<string, number>();

  for (const order of customerOrders) {
    const current = totals.get(order.product.size) || 0;
    totals.set(order.product.size, current + order.bundles);
  }

  return Array.from(totals.entries()).map(([size, bundles]) => ({ size, bundles }));
}

export function getGrandTotal(customerId: number): number {
  return orders
    .filter((o) => o.customerId === customerId)
    .reduce((sum, o) => sum + o.bundles, 0);
}
