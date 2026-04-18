"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { mockStocks, fieldDefs } from "@/lib/mock-data";
import { formatPercent, getReturnColor, cn } from "@/lib/utils";
import type { StockQuote, OperatorType } from "@/types";
import { Plus, X, Trash2, ArrowUpDown, RefreshCw, TrendingUp, Filter, Database } from "lucide-react";

interface ScreenerCondition {
  id: string;
  field: string;
  operator: OperatorType;
  value: string;
  value2?: string;
}

const operatorOptions = [
  { value: ">", label: "大于 >" },
  { value: ">=", label: "≥" },
  { value: "<", label: "小于 <" },
  { value: "<=", label: "≤" },
  { value: "between", label: "介于" },
];
const fieldOptions = fieldDefs.map((f) => ({ value: f.key, label: f.label }));

const universeOptions = [
  { value: "CSI300", label: "沪深300" },
  { value: "CSI500", label: "中证500" },
  { value: "CSI1000", label: "中证1000" },
  { value: "ALL_A", label: "A股全市场" },
];

function applyCondition(stock: StockQuote, cond: ScreenerCondition): boolean {
  const val = (stock as any)[cond.field];
  if (val === undefined || val === null) return false;
  const num = parseFloat(cond.value);
  if (isNaN(num)) return true;
  switch (cond.operator) {
    case ">": return val > num;
    case ">=": return val >= num;
    case "<": return val < num;
    case "<=": return val <= num;
    case "between": {
      const num2 = parseFloat(cond.value2 || "");
      return val >= num && val <= num2;
    }
    default: return true;
  }
}

type SortKey = keyof StockQuote;

export default function ScreenerPage() {
  // Data state
  const [stocks, setStocks] = useState<StockQuote[]>(mockStocks);
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<"mock" | "akshare">("mock");
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [universe, setUniverse] = useState("CSI500");

  // Screener state
  const [conditions, setConditions] = useState<ScreenerCondition[]>([
    { id: "1", field: "pe", operator: "between", value: "0", value2: "30" },
    { id: "2", field: "roe", operator: ">=", value: "15" },
  ]);
  const [sortKey, setSortKey] = useState<SortKey>("roe");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Fetch real data from API (which proxies to AKShare backend)
  const fetchStocks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/stocks?universe=${universe}&limit=200`);
      const json = await res.json();
      if (json.success && json.data?.length > 0) {
        setStocks(json.data);
        setDataSource(json.source === "akshare" ? "akshare" : "mock");
        setLastUpdated(new Date().toLocaleTimeString("zh-CN"));
      }
    } catch (err) {
      console.warn("Failed to fetch stocks, using mock data:", err);
      setStocks(mockStocks);
      setDataSource("mock");
    } finally {
      setLoading(false);
    }
  }, [universe]);

  useEffect(() => {
    fetchStocks();
  }, [fetchStocks]);

  const addCondition = () => {
    setConditions((prev) => [
      ...prev,
      { id: Date.now().toString(), field: "marketCap", operator: ">=", value: "50" },
    ]);
  };

  const removeCondition = (id: string) => setConditions((prev) => prev.filter((c) => c.id !== id));

  const updateCondition = (id: string, key: keyof ScreenerCondition, value: string) =>
    setConditions((prev) => prev.map((c) => (c.id === id ? { ...c, [key]: value } : c)));

  const filtered = useMemo(() => {
    let result = stocks.filter((s) => conditions.every((c) => applyCondition(s, c)));
    result = [...result].sort((a, b) => {
      const va = (a as any)[sortKey] ?? 0;
      const vb = (b as any)[sortKey] ?? 0;
      return sortDir === "desc" ? vb - va : va - vb;
    });
    return result;
  }, [stocks, conditions, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const cols: { key: SortKey; label: string; format: (v: any) => React.ReactNode }[] = [
    { key: "code", label: "代码", format: (v) => <span className="text-blue-400 font-mono text-xs">{v}</span> },
    { key: "name", label: "名称", format: (v) => <span className="text-slate-200 font-medium">{v}</span> },
    { key: "industry", label: "行业", format: (v) => <Badge variant="outline">{v || "—"}</Badge> },
    { key: "close", label: "现价", format: (v) => <span className="tabular-nums">{v?.toFixed(2)}</span> },
    { key: "change", label: "涨跌幅", format: (v) => <span className={cn("tabular-nums font-medium", getReturnColor(v))}>{formatPercent(v)}</span> },
    { key: "marketCap", label: "市值(亿)", format: (v) => <span className="tabular-nums">{v?.toFixed(0)}</span> },
    { key: "pe", label: "PE", format: (v) => <span className="tabular-nums">{v?.toFixed(1)}</span> },
    { key: "pb", label: "PB", format: (v) => <span className="tabular-nums">{v?.toFixed(2)}</span> },
    { key: "roe", label: "ROE%", format: (v) => <span className={cn("tabular-nums font-medium", v >= 15 ? "text-green-400" : "text-slate-300")}>{v?.toFixed(1)}%</span> },
    { key: "revenueGrowth", label: "营收增速%", format: (v) => <span className={cn("tabular-nums", getReturnColor(v))}>{formatPercent(v)}</span> },
    { key: "dividendYield", label: "股息率%", format: (v) => <span className="tabular-nums text-orange-400">{v?.toFixed(1)}%</span> },
    { key: "momentum60d", label: "60日动量%", format: (v) => <span className={cn("tabular-nums", getReturnColor(v))}>{formatPercent(v)}</span> },
  ];

  return (
    <AppLayout>
      <Topbar
        title="选股器"
        subtitle={`共找到 ${filtered.length} 只符合条件的股票`}
        actions={
          <div className="flex items-center gap-2">
            {/* Data source indicator */}
            <div className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs",
              dataSource === "akshare"
                ? "bg-green-500/10 text-green-400 border border-green-500/20"
                : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
            )}>
              <Database className="w-3 h-3" />
              {dataSource === "akshare" ? "AKShare 实时" : "Mock 数据"}
            </div>
            {lastUpdated && (
              <span className="text-xs text-slate-600">更新于 {lastUpdated}</span>
            )}
            <Button variant="outline" size="sm" onClick={fetchStocks} loading={loading}>
              <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
              刷新
            </Button>
          </div>
        }
      />
      <div className="p-6 space-y-5">
        {/* Universe + Conditions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-blue-400" />
                <CardTitle>筛选条件</CardTitle>
                <Badge variant="info">{conditions.length} 条件</Badge>
              </div>
              <div className="flex gap-2">
                <Select
                  value={universe}
                  options={universeOptions}
                  onChange={(e) => setUniverse(e.target.value)}
                  className="w-36"
                />
                <Button variant="outline" size="sm" onClick={addCondition}>
                  <Plus className="w-3.5 h-3.5" />添加条件
                </Button>
                <Button variant="outline" size="sm" onClick={() => setConditions([])}>
                  <Trash2 className="w-3.5 h-3.5" />清空
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2.5">
              {conditions.map((cond, i) => (
                <div
                  key={cond.id}
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#0f1117] border border-[#1e2a3a]"
                >
                  <span className="text-xs text-slate-600 w-8 shrink-0 text-center font-mono">
                    {i === 0 ? "IF" : "AND"}
                  </span>
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <Select value={cond.field} options={fieldOptions} onChange={(e) => updateCondition(cond.id, "field", e.target.value)} />
                    <Select value={cond.operator} options={operatorOptions} onChange={(e) => updateCondition(cond.id, "operator", e.target.value as OperatorType)} />
                    <Input type="number" value={cond.value} placeholder="值" onChange={(e) => updateCondition(cond.id, "value", e.target.value)} />
                    {cond.operator === "between" ? (
                      <Input type="number" value={cond.value2 || ""} placeholder="至" onChange={(e) => updateCondition(cond.id, "value2", e.target.value)} />
                    ) : (
                      <div className="flex items-center">
                        <span className="text-xs text-slate-600">{fieldDefs.find((f) => f.key === cond.field)?.unit || ""}</span>
                      </div>
                    )}
                  </div>
                  <button onClick={() => removeCondition(cond.id)} className="text-slate-600 hover:text-red-400 transition-colors p-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {conditions.length === 0 && (
                <div className="text-center py-8 text-slate-600 text-sm">点击「添加条件」开始筛选股票</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle>筛选结果</CardTitle>
                <Badge variant="success">{filtered.length} 只</Badge>
                {dataSource === "akshare" && (
                  <Badge variant="info">AKShare 实时数据</Badge>
                )}
              </div>
              <Button variant="outline" size="sm" onClick={() => window.location.href = "/strategy/builder"}>
                <TrendingUp className="w-3.5 h-3.5" />转为策略
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-16 gap-3">
                <RefreshCw className="w-5 h-5 text-blue-400 animate-spin" />
                <span className="text-sm text-slate-400">正在从 AKShare 获取实时数据...</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[#1e2a3a]">
                      <th className="text-left text-slate-500 font-medium py-2 pr-3 w-8">#</th>
                      {cols.map((col) => (
                        <th
                          key={col.key}
                          className="text-left text-slate-500 font-medium py-2 px-2 whitespace-nowrap cursor-pointer hover:text-slate-300 select-none"
                          onClick={() => handleSort(col.key)}
                        >
                          <span className="flex items-center gap-1">
                            {col.label}
                            {sortKey === col.key ? (
                              <span className="text-blue-400">{sortDir === "desc" ? "↓" : "↑"}</span>
                            ) : (
                              <ArrowUpDown className="w-3 h-3 opacity-30" />
                            )}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((stock, i) => (
                      <tr key={stock.code} className="border-b border-[#1e2a3a]/50 hover:bg-[#1a2030] transition-colors">
                        <td className="py-2.5 pr-3 text-slate-600">{i + 1}</td>
                        {cols.map((col) => (
                          <td key={col.key} className="py-2.5 px-2 whitespace-nowrap">
                            {col.format((stock as any)[col.key])}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={cols.length + 1} className="text-center py-12 text-slate-600">
                          没有符合条件的股票，请调整筛选条件
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
