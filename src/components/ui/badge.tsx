import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "danger" | "warning" | "info" | "outline";
  className?: string;
}

const variantStyles = {
  default: "bg-slate-700 text-slate-200",
  success: "bg-green-400/10 text-green-400",
  danger: "bg-red-400/10 text-red-400",
  warning: "bg-orange-400/10 text-orange-400",
  info: "bg-blue-400/10 text-blue-400",
  outline: "border border-slate-600 text-slate-400 bg-transparent",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
