"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts";
import type { EquityCurvePoint } from "@/types";
import { formatPercent } from "@/lib/utils";

interface EquityCurveChartProps {
  data: EquityCurvePoint[];
  height?: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a2030] border border-[#2d3748] rounded-lg px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1.5">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 mb-0.5">
            <span style={{ color: p.color }} className="w-1.5 h-1.5 rounded-full inline-block" />
            <span className="text-slate-400">{p.name}:</span>
            <span className="text-slate-200 font-medium tabular-nums">
              {((p.value - 1) * 100).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const formatTick = (val: number) => `${((val - 1) * 100).toFixed(0)}%`;

export function EquityCurveChart({ data, height = 320 }: EquityCurveChartProps) {
  const slim = data.filter((_, i) => i % 2 === 0);
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={slim} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
        <defs>
          <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="benchmarkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#64748b" stopOpacity={0.1} />
            <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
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
          tickFormatter={formatTick}
          domain={["auto", "auto"]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, color: "#64748b", paddingTop: 8 }}
          formatter={(v) => <span style={{ color: "#94a3b8" }}>{v}</span>}
        />
        <ReferenceLine y={1} stroke="#1e2a3a" strokeDasharray="4 4" />
        <Area
          type="monotone"
          dataKey="portfolioValue"
          name="策略净值"
          stroke="#3b82f6"
          strokeWidth={2}
          fill="url(#portfolioGrad)"
          dot={false}
          activeDot={{ r: 3, fill: "#3b82f6" }}
        />
        <Area
          type="monotone"
          dataKey="benchmarkValue"
          name="基准指数"
          stroke="#64748b"
          strokeWidth={1.5}
          fill="url(#benchmarkGrad)"
          dot={false}
          activeDot={{ r: 3, fill: "#64748b" }}
          strokeDasharray="4 2"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
