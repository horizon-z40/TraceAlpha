"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/charts/metric-card";
import { mockBacktestResults, templateStrategies } from "@/lib/mock-data";
import { formatPercent, getReturnColor, cn } from "@/lib/utils";
import Link from "next/link";
import {
  TrendingUp,
  Plus,
  ArrowRight,
  BarChart2,
  BookMarked,
  Layers,
  RefreshCw,
  Database,
} from "lucide-react";
import { MiniChart } from "@/components/charts/mini-chart";

interface IndexQuote {
  code: string;
  name: string;
  price: number;
  change: number;
  ytd: number;
}

export default function DashboardPage() {
  const [indices, setIndices] = useState<IndexQuote[]>([]);
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState<"mock" | "akshare">("mock");
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/indices");
        const json = await res.json();
        if (json.success && json.data?.length > 0) {
          setIndices(json.data);
          setDataSource("akshare");
          setLastUpdated(new Date().toLocaleTimeString("zh-CN"));
        }
      } catch (err) {
        console.warn("Failed to fetch indices:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const latestBacktest = mockBacktestResults[0];

  return (
    <AppLayout>
      <Topbar
        title="仪表盘"
        subtitle="欢迎使用 TraceAlpha 量化研究平台"
        actions={
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs",
                dataSource === "akshare"
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
              )}
            >
              <Database className="w-3 h-3" />
              {dataSource === "akshare" ? "AKShare" : "Mock"}
            </div>
            {lastUpdated && (
              <span className="text-xs text-slate-600">{lastUpdated}</span>
            )}
          </div>
        }
      />
      <div className="p-6 space-y-6">
        {/* Market overview */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              市场概览
            </h2>
            {lastUpdated && (
              <span className="text-xs text-slate-600">更新于 {lastUpdated}</span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {indices.map((idx) => (
              <div
                key={idx.code}
                className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-3 hover:border-blue-500/20 transition-colors"
              >
                <p className="text-xs text-slate-500 mb-1 truncate">{idx.name}</p>
                <p className="text-sm font-bold text-slate-200 tabular-nums">
                  {idx.price.toLocaleString()}
                </p>
                <p className={cn("text-xs tabular-nums font-medium", getReturnColor(idx.change))}>
                  {formatPercent(idx.change)} 今日
                </p>
                <p className={cn("text-xs tabular-nums", getReturnColor(idx.ytd))}>
                  {formatPercent(idx.ytd)} 今年
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick actions */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/strategy/builder">
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5 flex items-center gap-4 hover:border-blue-500/40 hover:bg-blue-500/10 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                <Plus className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
                  新建策略
                </p>
                <p className="text-xs text-slate-500">从头构建选股策略</p>
              </div>
            </div>
          </Link>
          <Link href="/templates">
            <div className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-5 flex items-center gap-4 hover:border-blue-500/20 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                <BookMarked className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200">加载模板策略</p>
                <p className="text-xs text-slate-500">使用预置策略快速开始</p>
              </div>
            </div>
          </Link>
          <Link href="/screener">
            <div className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-5 flex items-center gap-4 hover:border-blue-500/20 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200">股票筛选</p>
                <p className="text-xs text-slate-500">按指标实时筛选股票</p>
              </div>
            </div>
          </Link>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Latest backtest */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>最近回测结果</CardTitle>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {latestBacktest.strategyName}
                    </p>
                  </div>
                  <Link href={`/backtest/${latestBacktest.id}`}>
                    <Button variant="ghost" size="sm">
                      查看详情 <ArrowRight className="w-3 h-3" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  <MetricCard
                    label="累计收益"
                    value={`+${latestBacktest.metrics.totalReturn}%`}
                    highlight
                  />
                  <MetricCard label="年化收益 CAGR" value={`+${latestBacktest.metrics.cagr}%`} />
                  <MetricCard label="最大回撤" value={`${latestBacktest.metrics.maxDrawdown}%`} />
                  <MetricCard label="Sharpe Ratio" value={latestBacktest.metrics.sharpeRatio} />
                </div>
                <MiniChart data={latestBacktest.equityCurve} />
              </CardContent>
            </Card>
          </div>

          {/* Template strategies */}
          <div>
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>热门模板策略</CardTitle>
                  <Link href="/templates">
                    <Button variant="ghost" size="sm">
                      全部
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templateStrategies.slice(0, 4).map((tpl) => (
                    <Link key={tpl.id} href={`/templates?id=${tpl.id}`}>
                      <div className="flex items-center justify-between p-3 rounded-lg border border-[#1e2a3a] hover:border-blue-500/30 hover:bg-[#1a2030] transition-colors cursor-pointer">
                        <div>
                          <p className="text-xs font-medium text-slate-300">
                            {tpl.config.name}
                          </p>
                          <p className="text-[10px] text-slate-600 mt-0.5">
                            {tpl.templateCategory}
                          </p>
                        </div>
                        <div className="flex gap-1.5">
                          {tpl.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-[10px]">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All backtests */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              我的回测记录
            </h2>
            <Link href="/backtest">
              <Button variant="ghost" size="sm">
                查看全部
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockBacktestResults.map((bt) => (
              <Link key={bt.id} href={`/backtest/${bt.id}`}>
                <div className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-4 hover:border-blue-500/30 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-200">
                        {bt.strategyName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {bt.config.startDate} — {bt.config.endDate} ·{" "}
                        {bt.config.rebalanceFreq === "monthly" ? "月度调仓" : "季度调仓"}
                      </p>
                    </div>
                    <Badge variant={bt.status === "completed" ? "success" : "warning"}>
                      {bt.status === "completed" ? "已完成" : "运行中"}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: "累计收益", value: `+${bt.metrics.totalReturn}%`, color: "text-green-400" },
                      { label: "年化", value: `+${bt.metrics.cagr}%`, color: "text-green-400" },
                      { label: "最大回撤", value: `${bt.metrics.maxDrawdown}%`, color: "text-red-400" },
                      { label: "Sharpe", value: bt.metrics.sharpeRatio.toString(), color: "text-blue-400" },
                    ].map((m) => (
                      <div key={m.label}>
                        <p className="text-[10px] text-slate-600">{m.label}</p>
                        <p className={cn("text-xs font-bold tabular-nums", m.color)}>
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Risk disclaimer */}
        <div className="text-xs text-slate-700 text-center pb-4">
          本平台仅供教育研究与策略验证，不构成投资建议。历史回测结果不代表未来表现，用户应自行承担投资风险。
        </div>
      </div>
    </AppLayout>
  );
}
