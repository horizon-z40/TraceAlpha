import { cn, formatPercent, getReturnColor } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
  description?: string;
  highlight?: boolean;
  size?: "sm" | "md" | "lg";
}

export function MetricCard({
  label,
  value,
  unit,
  change,
  description,
  highlight,
  size = "md",
}: MetricCardProps) {
  const isNum = typeof value === "number";
  const displayValue = typeof value === "number" ? value.toFixed(2) : value;

  return (
    <div
      className={cn(
        "rounded-xl border bg-[#161b27] p-4 space-y-1",
        highlight ? "border-blue-500/30 bg-blue-500/5" : "border-[#1e2a3a]"
      )}
    >
      <p className="text-xs text-slate-500 font-medium">{label}</p>
      <div className="flex items-end gap-1.5">
        <span
          className={cn(
            "font-bold tabular-nums",
            size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-base",
            highlight ? "text-blue-400" : "text-slate-100"
          )}
        >
          {displayValue}
        </span>
        {unit && <span className="text-xs text-slate-500 mb-0.5">{unit}</span>}
      </div>
      {(change !== undefined || description) && (
        <div className="flex items-center gap-1.5">
          {change !== undefined && (
            <span className={cn("text-xs flex items-center gap-0.5", getReturnColor(change))}>
              {change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {formatPercent(change)}
            </span>
          )}
          {description && <span className="text-xs text-slate-600">{description}</span>}
        </div>
      )}
    </div>
  );
}
