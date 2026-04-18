"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BarChart2,
  Search,
  Layers,
  FlaskConical,
  BookMarked,
  Settings,
  TrendingUp,
  LayoutDashboard,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "仪表盘", icon: LayoutDashboard },
  { href: "/screener", label: "选股器", icon: Search },
  { href: "/strategy/builder", label: "策略构建", icon: Layers },
  { href: "/backtest", label: "回测结果", icon: BarChart2 },
  { href: "/templates", label: "模板策略", icon: BookMarked },
  { href: "/strategies", label: "我的策略", icon: FlaskConical },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#0d1117] border-r border-[#1e2a3a] flex flex-col z-40">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 px-5 py-4 border-b border-[#1e2a3a]">
        <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-slate-100 tracking-wide text-base">TraceAlpha</span>
      </Link>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors group",
                active
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "text-slate-500 hover:text-slate-200 hover:bg-[#1a2030]"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3 h-3 opacity-50" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-3 border-t border-[#1e2a3a] space-y-0.5">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-500 hover:text-slate-200 hover:bg-[#1a2030] transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>设置</span>
        </Link>
        {/* Risk disclaimer */}
        <p className="px-3 pt-2 pb-1 text-[10px] text-slate-600 leading-relaxed">
          本平台仅供研究与策略验证，不构成投资建议。历史回测不代表未来表现。
        </p>
      </div>
    </aside>
  );
}
