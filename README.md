# Crypto Live — Real-Time Crypto Price Dashboard

Crypto Live is a Next.js app that displays live cryptocurrency prices (USD) with 24h change and a small sparkline chart for each coin. Data comes from CoinGecko through a Next.js API route.

---

## Overview

### What it does

- Shows a grid of crypto cards (price, 24h % change, sparkline)
- Auto-refreshes every 30 seconds + manual refresh button
- Includes animated background effects

### Tech

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Recharts (sparklines)
- CoinGecko API (via `/api/coins`)

---

## Setup & Run

### Requirements

- Node.js 18+

### Install

`npm install`

### Run (dev)

`npm run dev`  
Open `http://localhost:3000`

### Build / Start (prod)

`npm run build`  
`npm run start`

---

## How it works

### Data flow

UI → `GET /api/coins` → CoinGecko → UI renders cards + sparklines.

### Key files

- `src/app/page.tsx` — page entry
- `src/app/components/PriceBoard.tsx` — main dashboard UI + fetching/refresh
- `src/app/components/CoinSparkline.tsx` — Recharts sparkline
- `src/app/api/coins/route.ts` — server route that fetches CoinGecko data

---

## Customize

### Change the coin list

Edit `COINS` in `src/app/api/coins/route.ts`

### Change refresh interval

Edit `REFRESH_MS` (default `30000`) in `src/app/components/PriceBoard.tsx`
