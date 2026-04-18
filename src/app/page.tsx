import Link from "next/link";
import { TrendingUp, ArrowRight, BarChart2, Search, Layers, ShieldCheck, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LandingChart } from "@/components/landing/landing-chart";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-200">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1e2a3a] bg-[#0d1117]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-100 text-base tracking-wide">TraceAlpha</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">功能</Link>
            <Link href="/templates" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">模板策略</Link>
            <Link href="#disclaimer" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">风险提示</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">登录</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">开始使用</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="info" className="mb-6 text-xs px-3 py-1">
            🔬 量化策略研究平台 · 公开测试版
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100 leading-tight mb-6">
            用数据验证
            <br />
            <span className="text-blue-400">你的选股逻辑</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            把主观判断变成可回测的量化策略。设置筛选条件、构建选股规则、查看历史回测结果，
            让每一个投资假设都有数据支撑。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                立即开始回测
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/templates">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                查看示例策略
              </Button>
            </Link>
          </div>
          <p className="text-xs text-slate-600 mt-6">
            本平台仅供研究与策略验证，不构成任何投资建议。历史回测结果不代表未来表现。
          </p>
        </div>
      </section>

      {/* Chart preview */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-[#1e2a3a] bg-[#0f1117] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-sm font-semibold text-slate-200">低估值高ROE策略</h3>
                  <Badge variant="success">+187.4%</Badge>
                </div>
                <p className="text-xs text-slate-500">2019/01 — 2024/12 · 沪深300基准 · 月度调仓</p>
              </div>
              <div className="flex gap-4 text-right">
                <div>
                  <p className="text-xs text-slate-500">年化收益</p>
                  <p className="text-sm font-bold text-green-400">+21.8%</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Sharpe</p>
                  <p className="text-sm font-bold text-blue-400">1.42</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">最大回撤</p>
                  <p className="text-sm font-bold text-red-400">-28.3%</p>
                </div>
              </div>
            </div>
            <LandingChart />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 border-t border-[#1e2a3a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-3">完整的量化研究工作流</h2>
            <p className="text-slate-400 text-sm">从选股到回测，从分析到优化，一站式完成</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-6 hover:border-blue-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-sm font-semibold text-slate-200 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                <ul className="mt-3 space-y-1">
                  {f.points.map((p) => (
                    <li key={p} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-blue-500/50 inline-block" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics showcase */}
      <section className="py-20 px-6 bg-[#0d1117] border-t border-[#1e2a3a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-100 mb-3">专业级回测指标</h2>
            <p className="text-slate-400 text-sm">超过15项核心绩效指标，全面评估策略表现</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {metricsShowcase.map((m) => (
              <div key={m.label} className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-4 text-center">
                <div className={`text-xl font-bold mb-1 tabular-nums ${m.color}`}>{m.value}</div>
                <div className="text-xs text-slate-500">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-[#1e2a3a]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4">
            开始验证你的选股策略
          </h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            无需编程，只需设置条件。TraceAlpha帮你把选股逻辑变成严谨的量化策略，
            用历史数据检验每一个假设。
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="gap-2">
              免费开始使用
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section id="disclaimer" className="py-10 px-6 border-t border-[#1e2a3a] bg-[#0d1117]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-3 p-4 rounded-xl border border-orange-500/20 bg-orange-500/5">
            <ShieldCheck className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-500 leading-relaxed">
              <strong className="text-orange-400 block mb-1">风险提示</strong>
              本平台所有回测分析仅供教育研究与策略验证使用，不构成任何投资建议或推介。
              历史回测结果受数据质量、交易成本假设、幸存者偏差等多种因素影响，不代表未来实际投资表现。
              用户应独立进行投资判断并自行承担所有投资风险。股市有风险，入市须谨慎。
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#1e2a3a]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center">
              <TrendingUp className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-400">TraceAlpha</span>
          </div>
          <p className="text-xs text-slate-600">
            © 2025 TraceAlpha · 量化策略研究平台 · 仅供研究使用
          </p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: Search,
    title: "多维度选股筛选",
    description: "支持估值、财务质量、成长性、技术指标等多维度条件组合筛选，覆盖A股全市场。",
    points: ["PE/PB/ROE等财务指标", "动量/波动率技术指标", "行业板块过滤", "多条件AND/OR组合"],
  },
  {
    icon: Layers,
    title: "可视化策略构建",
    description: "无需编程，通过拖拽和表单搭建完整的选股策略，支持多因子加权评分。",
    points: ["可视化规则配置", "调仓频率与持仓设置", "止损止盈风控规则", "因子权重自定义"],
  },
  {
    icon: BarChart2,
    title: "严谨历史回测",
    description: "考虑交易成本、滑点、涨跌停等真实交易约束，尽量规避未来函数和幸存者偏差。",
    points: ["考虑手续费和滑点", "逐期持仓明细", "调仓记录与交易日志", "与基准指数对比"],
  },
  {
    icon: TrendingUp,
    title: "深度结果分析",
    description: "15+核心绩效指标，净值曲线、回撤、月度热力图等专业图表，全面呈现策略表现。",
    points: ["Sharpe/Sortino/Calmar", "月度收益热力图", "行业分布分析", "超额收益归因"],
  },
];

const metricsShowcase = [
  { label: "年化收益 CAGR", value: "21.8%", color: "text-green-400" },
  { label: "最大回撤", value: "-28.3%", color: "text-red-400" },
  { label: "Sharpe Ratio", value: "1.42", color: "text-blue-400" },
  { label: "胜率", value: "63.2%", color: "text-green-400" },
  { label: "Alpha", value: "+12.4%", color: "text-purple-400" },
  { label: "Beta", value: "0.85", color: "text-slate-300" },
  { label: "超额收益", value: "+124%", color: "text-green-400" },
  { label: "Sortino", value: "1.87", color: "text-blue-400" },
  { label: "年化波动率", value: "18.7%", color: "text-orange-400" },
  { label: "换手率", value: "28.4%", color: "text-slate-300" },
];
