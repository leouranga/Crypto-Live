import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const COINS = [
  "bitcoin",
  "ethereum",
  "solana",
  "cardano",
  "dogecoin",
  "ripple",
  "polkadot",
  "chainlink",
];
const VS_CURRENCY = "usd";

export async function GET() {
  const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
  url.searchParams.set("vs_currency", VS_CURRENCY);
  url.searchParams.set("ids", COINS.join(","));
  url.searchParams.set("order", "market_cap_desc");
  url.searchParams.set("per_page", String(COINS.length));
  url.searchParams.set("page", "1");
  url.searchParams.set("sparkline", "true");
  url.searchParams.set("price_change_percentage", "24h");

  const res = await fetch(url.toString(), { cache: "no-store" });

  if (res.status === 429) {
    return NextResponse.json(
      { error: "Rate limited by CoinGecko. Refresh less often." },
      { status: 429 }
    );
  }

  if (!res.ok) {
    return NextResponse.json(
      { error: `CoinGecko error: ${res.status}` },
      { status: 500 }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}
