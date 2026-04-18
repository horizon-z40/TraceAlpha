"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockBacktestResults } from "@/lib/mock-data";
import { getReturnColor, cn } from "@/lib/utils";
import Link from "next/link";
import { BarChart2, ArrowRight } from "lucide-react";
import { MiniChart } from "@/components/charts/mini-chart";

export default function BacktestListPage() {
  return (
    <AppLayout>
      <Topbar title="回测结果" subtitle={`共 ${mockBacktestResults.length} 条回测记录`} />
      <div className="p-6 space-y-4">
        {mockBacktestResults.map((bt) => (
          <Link key={bt.id} href={`/backtest/${bt.id}`}>
            <div className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-5 hover:border-blue-500/30 transition-colors cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-sm font-semibold text-slate-200">{bt.strategyName}</h3>
                    <Badge variant="success">已完成</Badge>
                  </div>
                  <p className="text-xs text-slate-500">
                    {bt.config.startDate} — {bt.config.endDate} · {bt.config.universe} · {bt.config.holdCount}只持仓
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  查看详情 <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-4">
                {[
                  { label: "累计收益", value: `+${bt.metrics.totalReturn}%`, color: "text-green-400" },
                  { label: "年化 CAGR", value: `+${bt.metrics.cagr}%`, color: "text-green-400" },
                  { label: "最大回撤", value: `${bt.metrics.maxDrawdown}%`, color: "text-red-400" },
                  { label: "Sharpe", value: bt.metrics.sharpeRatio.toString(), color: "text-blue-400" },
                  { label: "Alpha", value: `+${bt.metrics.alpha}%`, color: "text-purple-400" },
                  { label: "Beta", value: bt.metrics.beta.toString(), color: "text-slate-300" },
                  { label: "胜率", value: `${bt.metrics.winRate}%`, color: "text-green-400" },
                  { label: "超额收益", value: `+${bt.metrics.excessReturn}%`, color: "text-blue-400" },
                ].map((m) => (
                  <div key={m.label}>
                    <p className="text-[10px] text-slate-600">{m.label}</p>
                    <p className={cn("text-xs font-bold tabular-nums", m.color)}>{m.value}</p>
                  </div>
                ))}
              </div>
              <MiniChart data={bt.equityCurve} />
            </div>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
