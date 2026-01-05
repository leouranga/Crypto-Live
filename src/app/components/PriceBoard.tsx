"use client";

import { useEffect, useMemo, useState } from "react";
import CoinSparkline from "./CoinSparkline";

type Coin = {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h?: number;
  last_updated?: string;
  sparkline_in_7d?: { price: number[] };
};

const REFRESH_MS = 30000;

export default function PriceBoard() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const money = useMemo(
    () =>
      new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
    []
  );

  async function load() {
    try {
      setError(null);
      const res = await fetch("/api/coins", { cache: "no-store" });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || `Request failed: ${res.status}`);
      }

      const data: Coin[] = await res.json();
      setCoins(data);
      setLastUpdated(new Date());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const t = setInterval(load, REFRESH_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">
            Live Crypto Prices
          </h1>
          <p className="text-sm text-slate-400">
            Updates every {Math.round(REFRESH_MS / 1000)}s
            {lastUpdated
              ? ` • Last updated: ${lastUpdated.toLocaleTimeString()}`
              : ""}
          </p>
        </div>

        <button
          onClick={load}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:bg-white/10 active:scale-[0.99]"
        >
          Refresh now
        </button>
      </div>

      {loading && <p className="text-sm text-slate-300">Loading…</p>}

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
          <div className="mt-2 text-xs text-red-200/80">
            Try again in a few seconds.
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {coins.map((c) => {
          const change = c.price_change_percentage_24h ?? 0;
          const up = change >= 0;

          return (
            <div
              key={c.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-sm text-slate-400">
                    {c.symbol.toUpperCase()}
                  </div>
                  <div className="truncate text-lg font-semibold text-slate-100">
                    {c.name}
                  </div>
                </div>

                <span
                  className={[
                    "shrink-0 rounded-full px-2 py-1 text-xs font-semibold",
                    up
                      ? "bg-green-500/10 text-green-200"
                      : "bg-red-500/10 text-red-200",
                  ].join(" ")}
                >
                  {up ? "+" : ""}
                  {change.toFixed(2)}%
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/20 p-2">
                <CoinSparkline prices={c.sparkline_in_7d?.price} />
                <div className="mt-1 text-right text-[11px] text-slate-400">
                  Last ~24h
                </div>
              </div>

              <div className="mt-4 text-3xl font-bold text-slate-100">
                {money.format(c.current_price)}
              </div>

              <div className="mt-1 text-xs text-slate-400">
                {c.last_updated
                  ? `Source updated: ${new Date(
                      c.last_updated
                    ).toLocaleTimeString()}`
                  : ""}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
