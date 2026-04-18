"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { templateStrategies } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Plus, Copy, Edit, Trash2, Play, BarChart2 } from "lucide-react";

export default function StrategiesPage() {
  return (
    <AppLayout>
      <Topbar
        title="我的策略"
        subtitle={`共 ${templateStrategies.length} 个策略`}
        actions={
          <Link href="/strategy/builder">
            <Button size="sm">
              <Plus className="w-3.5 h-3.5" />
              新建策略
            </Button>
          </Link>
        }
      />
      <div className="p-6">
        <div className="grid grid-cols-1 gap-3">
          {templateStrategies.map((s, i) => (
            <div
              key={s.id}
              className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-4 flex items-center gap-4 hover:border-blue-500/20 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 text-xs font-bold text-blue-400">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-sm font-semibold text-slate-200 truncate">{s.config.name}</h3>
                  <Badge variant="info">{s.templateCategory}</Badge>
                </div>
                <p className="text-xs text-slate-500 truncate">{s.config.description}</p>
                <div className="flex gap-3 mt-1">
                  <span className="text-[10px] text-slate-600">{s.config.universe}</span>
                  <span className="text-[10px] text-slate-600">
                    {s.config.rebalanceFreq === "monthly" ? "月度调仓" : "季度调仓"}
                  </span>
                  <span className="text-[10px] text-slate-600">{s.config.holdCount}只持仓</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link href="/backtest/bt_001">
                  <Button size="sm" variant="outline">
                    <BarChart2 className="w-3.5 h-3.5" />
                    回测结果
                  </Button>
                </Link>
                <Button size="sm">
                  <Play className="w-3.5 h-3.5" />
                  运行回测
                </Button>
                <Link href="/strategy/builder">
                  <Button size="sm" variant="ghost">
                    <Edit className="w-3.5 h-3.5" />
                  </Button>
                </Link>
                <Button size="sm" variant="ghost">
                  <Copy className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
