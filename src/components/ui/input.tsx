import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefix?: string;
  suffix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, prefix, suffix, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && <label className="text-xs font-medium text-slate-400">{label}</label>}
        <div className="relative flex items-center">
          {prefix && (
            <span className="absolute left-3 text-xs text-slate-500 select-none">{prefix}</span>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full bg-[#0f1117] border border-[#1e2a3a] rounded-lg text-sm text-slate-200",
              "px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500",
              "placeholder:text-slate-600 transition-colors",
              prefix && "pl-7",
              suffix && "pr-10",
              error && "border-red-500/50",
              className
            )}
            {...props}
          />
          {suffix && (
            <span className="absolute right-3 text-xs text-slate-500 select-none">{suffix}</span>
          )}
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && <label className="text-xs font-medium text-slate-400">{label}</label>}
        <select
          ref={ref}
          className={cn(
            "w-full bg-[#0f1117] border border-[#1e2a3a] rounded-lg text-sm text-slate-200",
            "px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500",
            "transition-colors appearance-none",
            error && "border-red-500/50",
            className
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#161b27]">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && <label className="text-xs font-medium text-slate-400">{label}</label>}
        <textarea
          ref={ref}
          className={cn(
            "w-full bg-[#0f1117] border border-[#1e2a3a] rounded-lg text-sm text-slate-200",
            "px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500",
            "placeholder:text-slate-600 transition-colors resize-none",
            error && "border-red-500/50",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
