"use client";

import { Bell, User, Plus, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function Topbar({ title, subtitle, actions }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#0d1117]/80 backdrop-blur-sm border-b border-[#1e2a3a] px-6 py-3 flex items-center justify-between">
      <div>
        {title && <h1 className="text-sm font-semibold text-slate-200">{title}</h1>}
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <Link href="/strategy/builder">
          <Button size="sm">
            <Plus className="w-3.5 h-3.5" />
            新建策略
          </Button>
        </Link>
        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-[#1e2a3a] transition-colors">
          <Bell className="w-4 h-4" />
        </button>
        <button className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-bold">
          U
        </button>
      </div>
    </header>
  );
}
