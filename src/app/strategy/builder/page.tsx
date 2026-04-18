"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { fieldDefs } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { StrategyConfig, FilterCondition, SortRule, RiskRule, OperatorType, WeightMethod, RebalanceFrequency } from "@/types";
import {
  Plus, X, Play, Save, ChevronDown, ChevronUp, Settings2, SlidersHorizontal,
  ShieldCheck, TrendingUp, BarChart3, ArrowUpDown, Layers
} from "lucide-react";
import { useRouter } from "next/navigation";

const operatorOptions = [
  { value: ">", label: "大于 >" },
  { value: ">=", label: "≥" },
  { value: "<", label: "小于 <" },
  { value: "<=", label: "≤" },
  { value: "between", label: "介于" },
];
const fieldOptions = fieldDefs.map((f) => ({ value: f.key, label: f.label }));

const rebalanceOptions: { value: RebalanceFrequency; label: string }[] = [
  { value: "daily", label: "每日" },
  { value: "weekly", label: "每周" },
  { value: "monthly", label: "每月" },
  { value: "quarterly", label: "每季度" },
];

const weightOptions: { value: WeightMethod; label: string }[] = [
  { value: "equal", label: "等权" },
  { value: "factor", label: "因子分数加权" },
  { value: "market_cap", label: "市值加权" },
];

const universeOptions = [
  { value: "CSI300", label: "沪深300成分股" },
  { value: "CSI500", label: "中证500成分股" },
  { value: "CSI1000", label: "中证1000成分股" },
  { value: "ALL_A", label: "A股全市场" },
  { value: "HS300", label: "恒生指数成分股" },
];

const benchmarkOptions = [
  { value: "000300.SH", label: "沪深300" },
  { value: "000905.SH", label: "中证500" },
  { value: "000852.SH", label: "中证1000" },
  { value: "000001.SH", label: "上证综指" },
];

interface FilterConditionState {
  id: string;
  field: string;
  operator: OperatorType;
  value: string;
  value2?: string;
}

interface SortRuleState {
  id: string;
  field: string;
  direction: "asc" | "desc";
  weight: string;
}

const sections = ["basic", "filter", "sort", "position", "risk"] as const;
type Section = (typeof sections)[number];

const sectionConfig = {
  basic: { label: "基础设置", icon: Settings2 },
  filter: { label: "选股条件", icon: SlidersHorizontal },
  sort: { label: "排序规则", icon: ArrowUpDown },
  position: { label: "仓位配置", icon: Layers },
  risk: { label: "风控规则", icon: ShieldCheck },
};

export default function StrategyBuilderPage() {
  const router = useRouter();
  const [expanded, setExpanded] = useState<Record<Section, boolean>>({
    basic: true,
    filter: true,
    sort: true,
    position: true,
    risk: false,
  });
  const [isRunning, setIsRunning] = useState(false);

  // Form state
  const [name, setName] = useState("我的新策略");
  const [description, setDescription] = useState("");
  const [universe, setUniverse] = useState("CSI500");
  const [benchmark, setBenchmark] = useState("000300.SH");
  const [startDate, setStartDate] = useState("2020-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");
  const [rebalance, setRebalance] = useState<RebalanceFrequency>("monthly");
  const [holdCount, setHoldCount] = useState("20");
  const [weightMethod, setWeightMethod] = useState<WeightMethod>("equal");
  const [commission, setCommission] = useState("10");
  const [slippage, setSlippage] = useState("5");
  const [initialCapital, setInitialCapital] = useState("1000000");

  const [filterConds, setFilterConds] = useState<FilterConditionState[]>([
    { id: "1", field: "pe", operator: "between", value: "0", value2: "30" },
    { id: "2", field: "roe", operator: ">=", value: "15" },
    { id: "3", field: "marketCap", operator: ">=", value: "30" },
  ]);

  const [sortRules, setSortRules] = useState<SortRuleState[]>([
    { id: "1", field: "roe", direction: "desc", weight: "0.6" },
    { id: "2", field: "pe", direction: "asc", weight: "0.4" },
  ]);

  const [riskRules, setRiskRules] = useState<{ type: string; value: string; enabled: boolean }[]>([
    { type: "max_drawdown", value: "-30", enabled: true },
    { type: "max_position", value: "10", enabled: true },
  ]);

  const toggle = (s: Section) => setExpanded((p) => ({ ...p, [s]: !p[s] }));

  const handleRunBacktest = async () => {
    setIsRunning(true);
    // Simulate backtest run
    await new Promise((r) => setTimeout(r, 2000));
    setIsRunning(false);
    router.push("/backtest/bt_001");
  };

  return (
    <AppLayout>
      <Topbar
        title="策略构建器"
        subtitle="可视化配置选股策略，设置回测参数"
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Save className="w-3.5 h-3.5" />
              保存
            </Button>
            <Button size="sm" onClick={handleRunBacktest} loading={isRunning}>
              <Play className="w-3.5 h-3.5" />
              {isRunning ? "回测运行中..." : "运行回测"}
            </Button>
          </div>
        }
      />

      {isRunning && (
        <div className="mx-6 mt-4 rounded-xl border border-blue-500/30 bg-blue-500/5 p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-blue-400 font-medium">正在运行历史回测...</span>
            <span className="text-xs text-slate-500">这通常需要几秒钟</span>
          </div>
          <div className="h-1.5 bg-[#1e2a3a] rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: "60%" }} />
          </div>
        </div>
      )}

      <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Builder */}
        <div className="xl:col-span-2 space-y-4">
          {/* Basic */}
          <BuilderSection
            section="basic"
            expanded={expanded.basic}
            onToggle={() => toggle("basic")}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="策略名称" value={name} onChange={(e) => setName(e.target.value)} />
              <Select
                label="股票池范围"
                value={universe}
                options={universeOptions}
                onChange={(e) => setUniverse(e.target.value)}
              />
              <Input
                label="回测开始日期"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <Input
                label="回测结束日期"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <Select
                label="基准指数"
                value={benchmark}
                options={benchmarkOptions}
                onChange={(e) => setBenchmark(e.target.value)}
              />
              <Select
                label="调仓频率"
                value={rebalance}
                options={rebalanceOptions}
                onChange={(e) => setRebalance(e.target.value as RebalanceFrequency)}
              />
              <div className="sm:col-span-2">
                <Textarea
                  label="策略描述（可选）"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="描述你的策略逻辑..."
                  rows={2}
                />
              </div>
            </div>
          </BuilderSection>

          {/* Filter conditions */}
          <BuilderSection
            section="filter"
            expanded={expanded.filter}
            onToggle={() => toggle("filter")}
            badge={`${filterConds.length} 条件`}
          >
            <div className="space-y-2">
              {filterConds.map((cond, i) => (
                <div
                  key={cond.id}
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#0f1117] border border-[#1e2a3a]"
                >
                  <span className="text-xs text-slate-600 w-8 shrink-0 text-center font-mono">
                    {i === 0 ? "IF" : "AND"}
                  </span>
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <Select
                      value={cond.field}
                      options={fieldOptions}
                      onChange={(e) =>
                        setFilterConds((p) =>
                          p.map((c) => (c.id === cond.id ? { ...c, field: e.target.value } : c))
                        )
                      }
                    />
                    <Select
                      value={cond.operator}
                      options={operatorOptions}
                      onChange={(e) =>
                        setFilterConds((p) =>
                          p.map((c) => (c.id === cond.id ? { ...c, operator: e.target.value as OperatorType } : c))
                        )
                      }
                    />
                    <Input
                      type="number"
                      value={cond.value}
                      placeholder="值"
                      onChange={(e) =>
                        setFilterConds((p) =>
                          p.map((c) => (c.id === cond.id ? { ...c, value: e.target.value } : c))
                        )
                      }
                    />
                    {cond.operator === "between" ? (
                      <Input
                        type="number"
                        value={cond.value2 || ""}
                        placeholder="至"
                        onChange={(e) =>
                          setFilterConds((p) =>
                            p.map((c) => (c.id === cond.id ? { ...c, value2: e.target.value } : c))
                          )
                        }
                      />
                    ) : (
                      <div className="flex items-center">
                        <span className="text-xs text-slate-600">
                          {fieldDefs.find((f) => f.key === cond.field)?.unit || ""}
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => setFilterConds((p) => p.filter((c) => c.id !== cond.id))}
                    className="text-slate-600 hover:text-red-400 transition-colors p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setFilterConds((p) => [
                    ...p,
                    { id: Date.now().toString(), field: "marketCap", operator: ">=", value: "30" },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" />
                添加条件
              </Button>
            </div>
          </BuilderSection>

          {/* Sort rules */}
          <BuilderSection
            section="sort"
            expanded={expanded.sort}
            onToggle={() => toggle("sort")}
            badge={`${sortRules.length} 规则`}
          >
            <div className="space-y-2">
              <p className="text-xs text-slate-500 mb-2">
                按以下因子对筛选出的股票进行排序打分，选取排名靠前的股票。权重之和应为 1。
              </p>
              {sortRules.map((rule, i) => (
                <div
                  key={rule.id}
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#0f1117] border border-[#1e2a3a]"
                >
                  <span className="text-xs text-slate-600 w-8 shrink-0 text-center font-mono">
                    #{i + 1}
                  </span>
                  <div className="flex-1 grid grid-cols-3 gap-2">
                    <Select
                      value={rule.field}
                      options={fieldOptions}
                      onChange={(e) =>
                        setSortRules((p) =>
                          p.map((r) => (r.id === rule.id ? { ...r, field: e.target.value } : r))
                        )
                      }
                    />
                    <Select
                      value={rule.direction}
                      options={[
                        { value: "desc", label: "从高到低" },
                        { value: "asc", label: "从低到高" },
                      ]}
                      onChange={(e) =>
                        setSortRules((p) =>
                          p.map((r) =>
                            r.id === rule.id
                              ? { ...r, direction: e.target.value as "asc" | "desc" }
                              : r
                          )
                        )
                      }
                    />
                    <Input
                      type="number"
                      value={rule.weight}
                      suffix="权重"
                      min={0}
                      max={1}
                      step={0.1}
                      onChange={(e) =>
                        setSortRules((p) =>
                          p.map((r) => (r.id === rule.id ? { ...r, weight: e.target.value } : r))
                        )
                      }
                    />
                  </div>
                  <button
                    onClick={() => setSortRules((p) => p.filter((r) => r.id !== rule.id))}
                    className="text-slate-600 hover:text-red-400 transition-colors p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setSortRules((p) => [
                    ...p,
                    { id: Date.now().toString(), field: "roe", direction: "desc", weight: "0.5" },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" />
                添加排序因子
              </Button>
            </div>
          </BuilderSection>

          {/* Position */}
          <BuilderSection
            section="position"
            expanded={expanded.position}
            onToggle={() => toggle("position")}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Input
                label="持仓数量"
                type="number"
                value={holdCount}
                suffix="只"
                min={1}
                max={100}
                onChange={(e) => setHoldCount(e.target.value)}
              />
              <Select
                label="仓位分配"
                value={weightMethod}
                options={weightOptions}
                onChange={(e) => setWeightMethod(e.target.value as WeightMethod)}
              />
              <Input
                label="手续费"
                type="number"
                value={commission}
                suffix="BP"
                onChange={(e) => setCommission(e.target.value)}
              />
              <Input
                label="滑点"
                type="number"
                value={slippage}
                suffix="BP"
                onChange={(e) => setSlippage(e.target.value)}
              />
              <Input
                label="初始资金"
                type="number"
                value={initialCapital}
                prefix="¥"
                onChange={(e) => setInitialCapital(e.target.value)}
              />
            </div>
          </BuilderSection>

          {/* Risk rules */}
          <BuilderSection
            section="risk"
            expanded={expanded.risk}
            onToggle={() => toggle("risk")}
          >
            <div className="space-y-2">
              {riskRules.map((rule) => (
                <div key={rule.type} className="flex items-center gap-3 p-3 rounded-lg bg-[#0f1117] border border-[#1e2a3a]">
                  <button
                    onClick={() =>
                      setRiskRules((p) =>
                        p.map((r) => (r.type === rule.type ? { ...r, enabled: !r.enabled } : r))
                      )
                    }
                    className={cn(
                      "w-8 h-4 rounded-full transition-colors relative shrink-0",
                      rule.enabled ? "bg-blue-500" : "bg-slate-700"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform",
                        rule.enabled ? "translate-x-4" : "translate-x-0.5"
                      )}
                    />
                  </button>
                  <span className="text-xs text-slate-400 flex-1">
                    {rule.type === "max_drawdown" && "最大回撤警戒"}
                    {rule.type === "max_position" && "单票最大仓位"}
                    {rule.type === "stop_loss" && "止损"}
                    {rule.type === "take_profit" && "止盈"}
                  </span>
                  <Input
                    type="number"
                    value={rule.value}
                    suffix={rule.type === "max_position" ? "%" : "%"}
                    className="w-28"
                    onChange={(e) =>
                      setRiskRules((p) =>
                        p.map((r) => (r.type === rule.type ? { ...r, value: e.target.value } : r))
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </BuilderSection>
        </div>

        {/* Right: Summary */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>策略预览</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">策略名称</p>
                  <p className="text-sm font-semibold text-slate-200">{name || "未命名策略"}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { label: "股票池", value: universeOptions.find((o) => o.value === universe)?.label },
                    { label: "基准", value: benchmarkOptions.find((o) => o.value === benchmark)?.label },
                    { label: "开始日期", value: startDate },
                    { label: "结束日期", value: endDate },
                    { label: "调仓频率", value: rebalanceOptions.find((o) => o.value === rebalance)?.label },
                    { label: "持仓数量", value: `${holdCount} 只` },
                    { label: "仓位分配", value: weightOptions.find((o) => o.value === weightMethod)?.label },
                    { label: "手续费", value: `${commission} BP` },
                    { label: "滑点", value: `${slippage} BP` },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-slate-600">{label}</p>
                      <p className="text-slate-300 font-medium">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#1e2a3a] pt-3">
                  <p className="text-xs text-slate-500 mb-2">选股条件 ({filterConds.length})</p>
                  <div className="space-y-1">
                    {filterConds.map((c) => (
                      <div key={c.id} className="text-xs text-slate-400 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-blue-400 inline-block" />
                        {fieldDefs.find((f) => f.key === c.field)?.label} {c.operator}{" "}
                        {c.value}
                        {c.operator === "between" ? ` ~ ${c.value2}` : ""}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-[#1e2a3a] pt-3">
                  <p className="text-xs text-slate-500 mb-2">排序规则 ({sortRules.length})</p>
                  <div className="space-y-1">
                    {sortRules.map((r) => (
                      <div key={r.id} className="text-xs text-slate-400 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-orange-400 inline-block" />
                        {fieldDefs.find((f) => f.key === r.field)?.label}{" "}
                        {r.direction === "desc" ? "↓高到低" : "↑低到高"} (权重 {r.weight})
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full" onClick={handleRunBacktest} loading={isRunning} size="lg">
            <Play className="w-4 h-4" />
            {isRunning ? "回测运行中..." : "运行历史回测"}
          </Button>
          <Button variant="outline" className="w-full" size="md">
            <Save className="w-4 h-4" />
            保存策略
          </Button>

          <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-3">
            <p className="text-[10px] text-slate-600 leading-relaxed">
              ⚠️ 回测仅供研究验证，不构成投资建议。历史表现不预示未来收益。
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

interface BuilderSectionProps {
  section: Section;
  expanded: boolean;
  onToggle: () => void;
  badge?: string;
  children: React.ReactNode;
}

function BuilderSection({ section, expanded, onToggle, badge, children }: BuilderSectionProps) {
  const { label, icon: Icon } = sectionConfig[section];
  return (
    <Card>
      <button
        className="w-full flex items-center justify-between p-4 text-left"
        onClick={onToggle}
      >
        <div className="flex items-center gap-2.5">
          <Icon className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-semibold text-slate-200">{label}</span>
          {badge && <Badge variant="info">{badge}</Badge>}
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-slate-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-500" />
        )}
      </button>
      {expanded && (
        <div className="px-4 pb-4 border-t border-[#1e2a3a] pt-4">
          {children}
        </div>
      )}
    </Card>
  );
}
