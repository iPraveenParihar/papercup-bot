# PP Paper Cups - Telegram Bot PoC

A proof-of-concept Telegram bot for a paper cup manufacturing business. Demonstrates a complete customer ordering experience with in-memory data.

## Installation

```bash
pnpm install
```

## Telegram Bot Token Setup

1. Open Telegram and search for **@BotFather**
2. Send `/newbot` and follow the prompts
3. Copy the token BotFather gives you

## Running Locally

```bash
BOT_TOKEN=your-token-here pnpm dev
```

To build and run compiled JS:

```bash
pnpm build
BOT_TOKEN=your-token-here pnpm start
```

## Project Structure

```
src/
  index.ts       Entry point, reads BOT_TOKEN and launches the bot
  bot.ts         Telegraf bot setup, routes commands and actions to handlers
  handlers.ts    All handler functions for commands, callbacks, and text input
  keyboards.ts   Inline keyboard builders (main menu, sizes, confirm, repeat)
  services.ts    Business logic (create order, history, totals)
  data.ts        In-memory data store (customers, products, orders, conversation state)
  types.ts       TypeScript interfaces
```

## Features

- **Order Flow** - Select cup size, enter quantity, confirm order
- **Order History** - View all past orders
- **Total Bundles** - Aggregated bundle counts by size
- **Repeat Last Order** - One-tap reorder
- **Price List** - Current prices for all sizes
- **Contact Sales** - Business contact info
- **Conversation State** - Tracks each user's position in the order flow
- **Input Validation** - Handles invalid quantities and unexpected messages
- **Cancellation** - `/cancel` at any step returns to the main menu

## Dummy Data

Three pre-loaded customers (matched by Telegram user ID):
- Raj Tea Stall (ID: 111111)
- Anand Bakery (ID: 222222)
- City Juice Center (ID: 333333)

Four cup sizes: 80 ml, 150 ml, 200 ml, 300 ml

## Known Limitations

- **In-memory only** - All data is lost when the bot restarts
- **Hardcoded customers** - Only the three dummy customers are recognized by name; other users see "Customer"
- **No authentication** - Any Telegram user can place orders
- **No payment integration** - Orders are recorded but no payment is processed
- **Single process** - Not designed for horizontal scaling
