import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
}

/**
 * Accessible segmented control built on native radio inputs: keyboard arrows,
 * form submission and screen readers work without JavaScript. The sliding
 * indicator is pure CSS (`.segmented` in globals.css).
 */
export function SegmentedControl({
  name,
  legend,
  options,
  defaultValue,
  className,
}: {
  name: string;
  legend: string;
  options: SegmentedOption[];
  defaultValue: string;
  className?: string;
}) {
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="sr-only">{legend}</legend>
      <div className="segmented glass-inset" style={{ "--segments": options.length } as CSSProperties}>
        {options.map((option) => (
          <label key={option.value} className="segmented-option">
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              className="sr-only"
            />
            <span>{option.label}</span>
            {option.hint && (
              <span className="rounded-full bg-accent px-2 py-0.5 text-[0.6875rem] font-semibold whitespace-nowrap text-accent-fg">
                {option.hint}
              </span>
            )}
          </label>
        ))}
        <span aria-hidden className="segmented-indicator" />
      </div>
    </fieldset>
  );
}
