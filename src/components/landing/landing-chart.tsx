"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { primaryBacktestResult } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a2030] border border-[#2d3748] rounded-lg px-3 py-2 text-xs">
        <p className="text-slate-400 mb-1.5">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 mb-0.5">
            <span style={{ color: p.color }} className="w-1.5 h-1.5 rounded-full inline-block" />
            <span className="text-slate-400">{p.name}:</span>
            <span className="text-slate-200 font-medium">
              {((p.value - 1) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function LandingChart() {
  const data = primaryBacktestResult.equityCurve.filter((_, i) => i % 3 === 0);
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
        <defs>
          <linearGradient id="lgBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="lgGray" x1="0" y1="0" x2="0" y2="1">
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
          tickFormatter={(v) => `${((v - 1) * 100).toFixed(0)}%`}
          domain={["auto", "auto"]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          formatter={(v) => <span style={{ color: "#94a3b8" }}>{v}</span>}
        />
        <Area type="monotone" dataKey="portfolioValue" name="策略净值" stroke="#3b82f6" strokeWidth={2} fill="url(#lgBlue)" dot={false} />
        <Area type="monotone" dataKey="benchmarkValue" name="沪深300" stroke="#64748b" strokeWidth={1.5} fill="url(#lgGray)" dot={false} strokeDasharray="4 2" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
