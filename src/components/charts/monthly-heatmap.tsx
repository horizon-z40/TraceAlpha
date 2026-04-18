"use client";

import { Tooltip, ResponsiveContainer } from "recharts";
import type { MonthlyReturn } from "@/types";

interface MonthlyHeatmapProps {
  data: MonthlyReturn[];
}

const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

function getColor(value: number): string {
  if (value > 8) return "bg-green-400/90 text-green-900";
  if (value > 5) return "bg-green-400/60 text-green-900";
  if (value > 2) return "bg-green-400/35 text-green-300";
  if (value > 0) return "bg-green-400/15 text-green-400";
  if (value > -2) return "bg-red-400/15 text-red-400";
  if (value > -5) return "bg-red-400/35 text-red-300";
  if (value > -8) return "bg-red-400/60 text-red-200";
  return "bg-red-400/90 text-red-100";
}

export function MonthlyHeatmap({ data }: MonthlyHeatmapProps) {
  const years = [...new Set(data.map((d) => d.year))].sort();

  const dataMap = new Map<string, number>();
  data.forEach((d) => dataMap.set(`${d.year}-${d.month}`, d.return));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr>
            <th className="text-left text-slate-500 font-medium pb-2 pr-3 w-12">年份</th>
            {MONTHS.map((m) => (
              <th key={m} className="text-center text-slate-500 font-medium pb-2 px-0.5 w-10">
                {m}
              </th>
            ))}
            <th className="text-center text-slate-500 font-medium pb-2 pl-3 w-16">全年</th>
          </tr>
        </thead>
        <tbody>
          {years.map((year) => {
            const yearReturns = Array.from({ length: 12 }, (_, i) => dataMap.get(`${year}-${i + 1}`) ?? null);
            const validReturns = yearReturns.filter((v): v is number => v !== null);
            const yearTotal =
              validReturns.length > 0
                ? (validReturns.reduce((acc, v) => acc * (1 + v / 100), 1) - 1) * 100
                : null;

            return (
              <tr key={year}>
                <td className="text-slate-400 pr-3 py-0.5 font-medium">{year}</td>
                {yearReturns.map((val, i) => (
                  <td key={i} className="px-0.5 py-0.5">
                    {val !== null ? (
                      <div
                        className={`rounded text-center py-1 px-0.5 tabular-nums font-medium ${getColor(val)}`}
                        title={`${year}年${i + 1}月: ${val.toFixed(2)}%`}
                      >
                        {val.toFixed(1)}%
                      </div>
                    ) : (
                      <div className="rounded text-center py-1 text-slate-700">—</div>
                    )}
                  </td>
                ))}
                <td className="pl-3 py-0.5">
                  {yearTotal !== null ? (
                    <div
                      className={`rounded text-center py-1 px-1 tabular-nums font-bold ${getColor(yearTotal)}`}
                    >
                      {yearTotal.toFixed(1)}%
                    </div>
                  ) : (
                    <div className="text-slate-700 text-center">—</div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
