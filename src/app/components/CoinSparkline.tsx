"use client";

import dynamic from "next/dynamic";
import type React from "react";

const ResponsiveContainer = dynamic(
  () => import("recharts").then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const LineChart = dynamic(() => import("recharts").then((m) => m.LineChart), {
  ssr: false,
});
const Line = dynamic(() => import("recharts").then((m) => m.Line), {
  ssr: false,
});
const Tooltip = dynamic(() => import("recharts").then((m) => m.Tooltip), {
  ssr: false,
});
const YAxis = dynamic(() => import("recharts").then((m) => m.YAxis), {
  ssr: false,
});

type Props = {
  prices?: number[];
};

export default function CoinSparkline({ prices }: Props) {
  if (!prices || prices.length === 0) return null;

  const N = Math.min(48, prices.length);
  const slice = prices.slice(-N);
  const data = slice.map((p, i) => ({ i, p }));

  const tooltipStyle: React.CSSProperties = {
    background: "rgba(2, 6, 23, 0.92)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    color: "white",
  };

  return (
    <div className="h-24 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 6, right: 6, bottom: 6, left: 6 }}
        >
          <YAxis domain={["dataMin", "dataMax"]} hide />
          <Tooltip
            cursor={false}
            labelFormatter={() => ""}
            formatter={(value) => {
              const v = Array.isArray(value) ? value[0] : value;
              const formatted =
                typeof v === "number" ? v.toFixed(2) : String(v);
              return [formatted, "USD"];
            }}
            contentStyle={tooltipStyle}
          />
          <Line type="monotone" dataKey="p" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
