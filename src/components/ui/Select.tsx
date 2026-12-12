import { useId, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { fieldClass } from "./Input";

type Props = SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string };

export function Select({ label, error, id, className, children, ...props }: Props) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        className={cn(fieldClass, error && "border-rose-500", className)}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-sm text-rose-600">{error}</p>}
    </div>
  );
}
