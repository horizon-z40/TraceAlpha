"use client";

import { AreaChart, Area, ResponsiveContainer } from "recharts";
import type { EquityCurvePoint } from "@/types";

export function MiniChart({ data }: { data: EquityCurvePoint[] }) {
  const slim = data.filter((_, i) => i % 4 === 0).slice(-40);
  const isPositive = slim[slim.length - 1]?.portfolioValue >= slim[0]?.portfolioValue;
  const color = isPositive ? "#22c55e" : "#ef4444";

  return (
    <ResponsiveContainer width="100%" height={80}>
      <AreaChart data={slim}>
        <defs>
          <linearGradient id="miniGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="portfolioValue"
          stroke={color}
          strokeWidth={1.5}
          fill="url(#miniGrad)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
