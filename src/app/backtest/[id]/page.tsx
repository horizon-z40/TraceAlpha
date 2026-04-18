"use client";

import { use, useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/charts/metric-card";
import { EquityCurveChart } from "@/components/charts/equity-curve-chart";
import { DrawdownChart } from "@/components/charts/drawdown-chart";
import { MonthlyHeatmap } from "@/components/charts/monthly-heatmap";
import { mockBacktestResults } from "@/lib/mock-data";
import { cn, formatPercent, getReturnColor } from "@/lib/utils";
import { Download, Share2, Copy, BarChart2, Table2, TrendingUp, Activity } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

type TabType = "overview" | "trades" | "holdings" | "analysis";

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#84cc16"];

const industryData = [
  { name: "消费", value: 28 },
  { name: "科技", value: 22 },
  { name: "医疗", value: 18 },
  { name: "制造", value: 15 },
  { name: "金融", value: 10 },
  { name: "其他", value: 7 },
];

const annualReturnData = [
  { year: "2019", strategy: 38.4, benchmark: 36.1 },
  { year: "2020", strategy: 27.3, benchmark: 27.2 },
  { year: "2021", strategy: -5.1, benchmark: -5.2 },
  { year: "2022", strategy: -12.4, benchmark: -21.6 },
  { year: "2023", strategy: 31.7, benchmark: 11.4 },
  { year: "2024", strategy: 24.5, benchmark: 14.9 },
];

const mockTrades = [
  { date: "2024-12-02", code: "000858.SZ", name: "五粮液", direction: "buy", shares: 200, price: 135.2, amount: 27040, commission: 27 },
  { date: "2024-12-02", code: "601318.SH", name: "中国平安", direction: "sell", shares: 300, price: 45.1, amount: 13530, commission: 14 },
  { date: "2024-11-01", code: "002415.SZ", name: "海康威视", direction: "buy", shares: 500, price: 31.8, amount: 15900, commission: 16 },
  { date: "2024-11-01", code: "000333.SZ", name: "美的集团", direction: "buy", shares: 400, price: 51.5, amount: 20600, commission: 21 },
  { date: "2024-10-01", code: "600519.SH", name: "贵州茅台", direction: "sell", shares: 50, price: 1680.0, amount: 84000, commission: 84 },
];

const mockHoldings = [
  { rank: 1, code: "000858.SZ", name: "五粮液", industry: "白酒", weight: 6.8, factorScore: 92.4, dayReturn: 0.51 },
  { rank: 2, code: "600519.SH", name: "贵州茅台", industry: "白酒", weight: 6.2, factorScore: 91.1, dayReturn: 0.32 },
  { rank: 3, code: "000333.SZ", name: "美的集团", industry: "家电", weight: 5.8, factorScore: 87.6, dayReturn: 1.23 },
  { rank: 4, code: "002415.SZ", name: "海康威视", industry: "安防", weight: 5.5, factorScore: 85.3, dayReturn: 2.14 },
  { rank: 5, code: "600276.SH", name: "恒瑞医药", industry: "医药", weight: 5.3, factorScore: 83.7, dayReturn: 1.87 },
  { rank: 6, code: "002594.SZ", name: "比亚迪", industry: "汽车", weight: 5.1, factorScore: 81.2, dayReturn: 3.41 },
  { rank: 7, code: "002475.SZ", name: "立讯精密", industry: "电子", weight: 4.9, factorScore: 79.8, dayReturn: 2.18 },
  { rank: 8, code: "600887.SH", name: "伊利股份", industry: "食品", weight: 4.7, factorScore: 78.4, dayReturn: 0.14 },
  { rank: 9, code: "000568.SZ", name: "泸州老窖", industry: "白酒", weight: 4.6, factorScore: 77.1, dayReturn: 0.92 },
  { rank: 10, code: "601166.SH", name: "兴业银行", industry: "银行", weight: 4.4, factorScore: 75.6, dayReturn: -0.28 },
];

export default function BacktestResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  const bt = mockBacktestResults.find((b) => b.id === id) || mockBacktestResults[0];

  const metrics = bt.metrics;

  return (
    <AppLayout>
      <Topbar
        title={bt.strategyName}
        subtitle={`${bt.config.startDate} — ${bt.config.endDate} · ${bt.config.rebalanceFreq === "monthly" ? "月度调仓" : "季度调仓"} · 基准: ${bt.config.benchmark}`}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="w-3.5 h-3.5" />
              分享
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-3.5 h-3.5" />
              导出
            </Button>
          </div>
        }
      />
      <div className="p-6 space-y-6">
        {/* Status badge */}
        <div className="flex items-center gap-3">
          <Badge variant="success">回测完成</Badge>
          <span className="text-xs text-slate-500">
            运行于 {new Date(bt.createdAt).toLocaleString("zh-CN")}
          </span>
          <Badge variant="outline">{bt.config.universe}</Badge>
          <Badge variant="outline">{bt.config.holdCount} 只持仓</Badge>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <MetricCard label="累计收益" value={`+${metrics.totalReturn}%`} highlight size="lg" />
          <MetricCard label="年化收益 CAGR" value={`+${metrics.cagr}%`} size="lg" />
          <MetricCard label="最大回撤" value={`${metrics.maxDrawdown}%`} size="lg" />
          <MetricCard label="Sharpe Ratio" value={metrics.sharpeRatio} size="lg" />
          <MetricCard label="超额收益" value={`+${metrics.excessReturn}%`} size="lg" />
          <MetricCard label="胜率" value={`${metrics.winRate}%`} size="lg" />
        </div>

        {/* Secondary metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <MetricCard label="Sortino Ratio" value={metrics.sortinoRatio} />
          <MetricCard label="Calmar Ratio" value={metrics.calmarRatio} />
          <MetricCard label="Alpha" value={`+${metrics.alpha}%`} />
          <MetricCard label="Beta" value={metrics.beta} />
          <MetricCard label="年化波动率" value={`${metrics.annualVolatility}%`} />
          <MetricCard label="信息比率" value={metrics.informationRatio} />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-[#1e2a3a]">
          {(
            [
              { key: "overview", label: "综合概览", icon: BarChart2 },
              { key: "trades", label: "交易记录", icon: Table2 },
              { key: "holdings", label: "持仓明细", icon: TrendingUp },
              { key: "analysis", label: "深度分析", icon: Activity },
            ] as { key: TabType; label: string; icon: any }[]
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2.5 text-sm border-b-2 transition-colors",
                activeTab === key
                  ? "border-blue-500 text-blue-400"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "overview" && (
          <OverviewTab bt={bt} />
        )}
        {activeTab === "trades" && (
          <TradesTab trades={mockTrades} />
        )}
        {activeTab === "holdings" && (
          <HoldingsTab holdings={mockHoldings} />
        )}
        {activeTab === "analysis" && (
          <AnalysisTab bt={bt} />
        )}
      </div>
    </AppLayout>
  );
}

function OverviewTab({ bt }: { bt: any }) {
  return (
    <div className="space-y-5">
      {/* Equity curve */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>策略净值曲线</CardTitle>
            <div className="flex gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-blue-400 inline-block" />策略
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-slate-500 inline-block border-dashed" />基准
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <EquityCurveChart data={bt.equityCurve} height={320} />
        </CardContent>
      </Card>

      {/* Drawdown */}
      <Card>
        <CardHeader>
          <CardTitle>回撤曲线</CardTitle>
        </CardHeader>
        <CardContent>
          <DrawdownChart data={bt.equityCurve} height={180} />
        </CardContent>
      </Card>

      {/* Annual returns & Industry */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader>
            <CardTitle>年度收益对比</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={annualReturnData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a3a" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={{ stroke: "#1e2a3a" }} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1a2030", border: "1px solid #2d3748", borderRadius: "8px", fontSize: 11 }}
                  formatter={(v: any) => [`${v.toFixed(1)}%`]}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => <span style={{ color: "#94a3b8" }}>{v === "strategy" ? "策略" : "基准"}</span>} />
                <Bar dataKey="strategy" name="strategy" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="benchmark" name="benchmark" fill="#1e2a3a" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>行业分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={industryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {industryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: "#1a2030", border: "1px solid #2d3748", borderRadius: "8px", fontSize: 11 }}
                  formatter={(v: any) => [`${v}%`]}
                />
                <Legend
                  wrapperStyle={{ fontSize: 11 }}
                  formatter={(v) => <span style={{ color: "#94a3b8" }}>{v}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>月度收益热力图</CardTitle>
        </CardHeader>
        <CardContent>
          <MonthlyHeatmap data={bt.monthlyReturns} />
        </CardContent>
      </Card>
    </div>
  );
}

function TradesTab({ trades }: { trades: typeof mockTrades }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>交易记录</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5" />
            导出 CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1e2a3a]">
              {["日期", "代码", "名称", "方向", "数量(股)", "价格(元)", "金额(元)", "手续费"].map((h) => (
                <th key={h} className="text-left text-slate-500 font-medium py-2 px-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trades.map((t, i) => (
              <tr key={i} className="border-b border-[#1e2a3a]/40 hover:bg-[#1a2030] transition-colors">
                <td className="py-2.5 px-2 text-slate-400">{t.date}</td>
                <td className="py-2.5 px-2 text-blue-400 font-mono">{t.code}</td>
                <td className="py-2.5 px-2 text-slate-200">{t.name}</td>
                <td className="py-2.5 px-2">
                  <Badge variant={t.direction === "buy" ? "success" : "danger"}>
                    {t.direction === "buy" ? "买入" : "卖出"}
                  </Badge>
                </td>
                <td className="py-2.5 px-2 tabular-nums text-slate-300">{t.shares.toLocaleString()}</td>
                <td className="py-2.5 px-2 tabular-nums text-slate-300">{t.price.toFixed(2)}</td>
                <td className="py-2.5 px-2 tabular-nums text-slate-300">{t.amount.toLocaleString()}</td>
                <td className="py-2.5 px-2 tabular-nums text-slate-500">{t.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function HoldingsTab({ holdings }: { holdings: typeof mockHoldings }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>最新期持仓明细</CardTitle>
          <span className="text-xs text-slate-500">截至 2024-12-31</span>
        </div>
      </CardHeader>
      <CardContent>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#1e2a3a]">
              {["排名", "代码", "名称", "行业", "仓位权重", "因子评分", "当日涨跌"].map((h) => (
                <th key={h} className="text-left text-slate-500 font-medium py-2 px-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <tr key={h.code} className="border-b border-[#1e2a3a]/40 hover:bg-[#1a2030] transition-colors">
                <td className="py-2.5 px-2 text-slate-500">#{h.rank}</td>
                <td className="py-2.5 px-2 text-blue-400 font-mono">{h.code}</td>
                <td className="py-2.5 px-2 text-slate-200 font-medium">{h.name}</td>
                <td className="py-2.5 px-2"><Badge variant="outline">{h.industry}</Badge></td>
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 bg-[#1e2a3a] rounded-full w-16">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${(h.weight / 10) * 100}%` }}
                      />
                    </div>
                    <span className="tabular-nums text-slate-300">{h.weight}%</span>
                  </div>
                </td>
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 bg-[#1e2a3a] rounded-full w-12">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${h.factorScore}%` }}
                      />
                    </div>
                    <span className="tabular-nums text-slate-300">{h.factorScore}</span>
                  </div>
                </td>
                <td className={cn("py-2.5 px-2 tabular-nums font-medium", getReturnColor(h.dayReturn))}>
                  {formatPercent(h.dayReturn)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

function AnalysisTab({ bt }: { bt: any }) {
  const metrics = bt.metrics;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <CardHeader><CardTitle>全面绩效指标</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2.5">
              {[
                { label: "累计收益", value: `+${metrics.totalReturn}%`, color: "text-green-400" },
                { label: "年化收益 CAGR", value: `+${metrics.cagr}%`, color: "text-green-400" },
                { label: "基准收益", value: `+${metrics.benchmarkReturn}%`, color: "text-slate-400" },
                { label: "超额收益", value: `+${metrics.excessReturn}%`, color: "text-blue-400" },
                { label: "最大回撤", value: `${metrics.maxDrawdown}%`, color: "text-red-400" },
                { label: "Sharpe Ratio", value: metrics.sharpeRatio.toFixed(2), color: "text-blue-400" },
                { label: "Sortino Ratio", value: metrics.sortinoRatio.toFixed(2), color: "text-blue-400" },
                { label: "Calmar Ratio", value: metrics.calmarRatio.toFixed(2), color: "text-blue-400" },
                { label: "Alpha", value: `+${metrics.alpha}%`, color: "text-green-400" },
                { label: "Beta", value: metrics.beta.toFixed(2), color: "text-slate-300" },
                { label: "信息比率", value: metrics.informationRatio.toFixed(2), color: "text-blue-400" },
                { label: "年化波动率", value: `${metrics.annualVolatility}%`, color: "text-orange-400" },
                { label: "胜率", value: `${metrics.winRate}%`, color: "text-green-400" },
                { label: "跑赢基准期数", value: `${metrics.beatBenchmarkRatio}%`, color: "text-green-400" },
                { label: "平均换手率", value: `${metrics.turnoverRate}%`, color: "text-slate-300" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between py-1.5 border-b border-[#1e2a3a]/40">
                  <span className="text-xs text-slate-500">{label}</span>
                  <span className={cn("text-xs font-bold tabular-nums", color)}>{value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>风险评估</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { label: "最大回撤", value: metrics.maxDrawdown, threshold: -30, good: false },
                  { label: "年化波动率", value: metrics.annualVolatility, threshold: 20, good: false },
                  { label: "Beta 系数", value: metrics.beta, threshold: 1, good: false },
                ].map(({ label, value, threshold, good }) => {
                  const isGood = good ? value >= threshold : value <= Math.abs(threshold);
                  return (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">{label}</span>
                      <div className="flex items-center gap-2">
                        <span className={cn("text-xs font-bold tabular-nums", isGood ? "text-green-400" : "text-orange-400")}>
                          {typeof value === "number" ? value.toFixed(2) : value}
                        </span>
                        <Badge variant={isGood ? "success" : "warning"}>
                          {isGood ? "良好" : "注意"}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>策略摘要</CardTitle></CardHeader>
            <CardContent>
              <div className="text-xs text-slate-400 leading-relaxed space-y-2">
                <p>
                  该策略在 {bt.config.startDate} 至 {bt.config.endDate} 期间，实现累计收益 +{metrics.totalReturn}%，
                  年化收益 +{metrics.cagr}%，显著优于基准指数 +{metrics.benchmarkReturn}%，
                  超额收益达 +{metrics.excessReturn}%。
                </p>
                <p>
                  风险控制方面，最大回撤为 {metrics.maxDrawdown}%，年化波动率 {metrics.annualVolatility}%，
                  Sharpe Ratio {metrics.sharpeRatio}，风险调整收益表现{metrics.sharpeRatio > 1 ? "优秀" : "良好"}。
                </p>
                <p className="text-orange-400/70">
                  ⚠️ 本分析仅供研究参考，不构成投资建议。历史表现不代表未来收益。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
