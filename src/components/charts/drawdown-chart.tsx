"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { EquityCurvePoint } from "@/types";

interface DrawdownChartProps {
  data: EquityCurvePoint[];
  height?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a2030] border border-[#2d3748] rounded-lg px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-red-400">回撤: {payload[0]?.value?.toFixed(2)}%</span>
        </div>
      </div>
    );
  }
  return null;
};

export function DrawdownChart({ data, height = 180 }: DrawdownChartProps) {
  const slim = data.filter((_, i) => i % 2 === 0);
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={slim} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
        <defs>
          <linearGradient id="drawdownGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: "#64748b", fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: "#1e2a3a" }}
          tickFormatter={(d) => d.slice(0, 7)}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: "#64748b", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v.toFixed(0)}%`}
          domain={["auto", 0]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="drawdown"
          stroke="#ef4444"
          strokeWidth={1.5}
          fill="url(#drawdownGrad)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
