"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Topbar } from "@/components/layout/topbar";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { templateStrategies } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Play, Copy, BookMarked, ArrowRight, Check } from "lucide-react";

const categories = ["全部", "价值投资", "动量策略", "成长投资", "红利投资", "多因子"];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [copied, setCopied] = useState<string | null>(null);
  const router = useRouter();

  const filtered = templateStrategies.filter(
    (t) => activeCategory === "全部" || t.templateCategory === activeCategory
  );

  const handleCopy = (id: string) => {
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleLoadAndBacktest = (id: string) => {
    router.push(`/backtest/bt_001`);
  };

  return (
    <AppLayout>
      <Topbar title="模板策略" subtitle="预置选股策略模板，一键加载并运行回测" />
      <div className="p-6 space-y-5">
        {/* Category filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                activeCategory === cat
                  ? "bg-blue-500 text-white"
                  : "bg-[#161b27] border border-[#1e2a3a] text-slate-400 hover:text-slate-200 hover:border-blue-500/30"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              className="rounded-xl border border-[#1e2a3a] bg-[#161b27] p-5 flex flex-col hover:border-blue-500/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                  <BookMarked className="w-5 h-5 text-blue-400" />
                </div>
                <Badge variant="info">{tpl.templateCategory}</Badge>
              </div>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">{tpl.config.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-4 flex-1">
                {tpl.config.description}
              </p>

              {/* Config summary */}
              <div className="grid grid-cols-2 gap-1.5 mb-4">
                {[
                  { label: "股票池", value: tpl.config.universe },
                  { label: "调仓", value: tpl.config.rebalanceFreq === "monthly" ? "月度" : "季度" },
                  { label: "持仓数", value: `${tpl.config.holdCount} 只` },
                  { label: "仓位", value: tpl.config.weightMethod === "equal" ? "等权" : "因子加权" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-600">{label}:</span>
                    <span className="text-[10px] text-slate-400 font-medium">{value}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex gap-1.5 flex-wrap mb-4">
                {tpl.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
                ))}
              </div>

              {/* Key conditions preview */}
              <div className="bg-[#0f1117] rounded-lg p-3 mb-4">
                <p className="text-[10px] text-slate-600 mb-1.5">选股条件预览</p>
                <div className="space-y-1">
                  {tpl.config.filterGroups[0]?.conditions.slice(0, 3).map((c) => (
                    <div key={c.id} className="text-[10px] text-slate-500 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-blue-400/50 inline-block" />
                      {c.fieldLabel} {c.operator} {Array.isArray(c.value) ? c.value.join(" ~ ") : c.value}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  size="sm"
                  onClick={() => handleLoadAndBacktest(tpl.id)}
                >
                  <Play className="w-3.5 h-3.5" />
                  加载并回测
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(tpl.id)}
                >
                  {copied === tpl.id ? (
                    <Check className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </Button>
                <Link href="/strategy/builder">
                  <Button variant="ghost" size="sm">
                    编辑
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-700 text-center pb-4">
          以上模板策略仅供研究参考，历史回测结果不代表未来表现，请勿作为投资依据。
        </div>
      </div>
    </AppLayout>
  );
}
