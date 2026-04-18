import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  loading?: boolean;
}

const variantStyles = {
  default: "bg-blue-500 hover:bg-blue-600 text-white border-transparent",
  outline: "bg-transparent hover:bg-[#1e2a3a] text-slate-300 border-[#2d3748] hover:border-blue-500/50",
  ghost: "bg-transparent hover:bg-[#1e2a3a] text-slate-400 hover:text-slate-200 border-transparent",
  danger: "bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30",
  success: "bg-green-500/10 hover:bg-green-500/20 text-green-400 border-green-500/30",
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-2.5 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "md", children, className, loading, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg border font-medium",
          "transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/50",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
