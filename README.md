# PP Paper Cups - Telegram Bot PoC

A proof-of-concept Telegram bot for a paper cup manufacturing business. Deploys on Supabase Edge Functions using Deno and grammY.

## Prerequisites

- [Supabase CLI](https://supabase.com/docs/guides/cli/getting-started)
- A Supabase project (free tier works)
- A Telegram Bot Token from [@BotFather](https://t.me/BotFather)

## Setup

Install the Supabase CLI:

```bash
npm install -g supabase
```

Link to your Supabase project:

```bash
supabase link --project-ref YOUR_PROJECT_REF
```

Set your bot token as a secret:

```bash
supabase secrets set BOT_TOKEN=your-token-here
```

## Deploy

```bash
supabase functions deploy telegram-bot --no-verify-jwt
```

After deploying, set the Telegram webhook:

```
https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://<PROJECT_REF>.supabase.co/functions/v1/telegram-bot?secret=<BOT_TOKEN>
```

## Local Development

```bash
supabase start
supabase functions serve telegram-bot --no-verify-jwt --env-file .env
```

Create a `.env` file:

```
BOT_TOKEN=your-token-here
```

Use ngrok to expose your local function for Telegram webhooks during development.

## Project Structure

```
supabase/functions/telegram-bot/
  index.ts       Webhook entry point (Deno.serve)
  bot.ts         grammY bot setup, routes commands and actions to handlers
  handlers.ts    All handler functions for commands, callbacks, and text input
  keyboards.ts   Inline keyboard builders (main menu, sizes, confirm, repeat)
  services.ts    Business logic (create order, history, totals)
  data.ts        In-memory data store (customers, products, orders, state)
  types.ts       TypeScript interfaces
```

## Features

- Order Flow - Select cup size, enter quantity, confirm order
- Order History - View all past orders
- Total Bundles - Aggregated bundle counts by size
- Repeat Last Order - One-tap reorder
- Price List - Current prices for all sizes
- Contact Sales - Business contact info
- Conversation State - Tracks each user's position in the order flow
- Input Validation - Handles invalid quantities and unexpected messages

## Known Limitations

- **In-memory data** - State resets on cold starts (edge functions are serverless)
- **Hardcoded customers** - Only three dummy customers are recognized by name
- **No authentication** - Any Telegram user can place orders
- **No payment integration** - Orders are recorded but no payment is processed
