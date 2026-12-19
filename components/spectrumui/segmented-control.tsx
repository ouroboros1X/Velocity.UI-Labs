"use client";

import React, { useEffect, useRef, useState } from "react";

export interface SegmentedControlOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  options?: SegmentedControlOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const DEFAULT_OPTIONS: SegmentedControlOption[] = [
  { value: "preview", label: "Preview" },
  { value: "code", label: "Code" },
  { value: "tokens", label: "Tokens" },
];

export function SegmentedControl({
  options = DEFAULT_OPTIONS,
  value: controlledValue,
  defaultValue = options[0]?.value ?? "",
  onChange,
  size = "md",
  className = "",
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = controlledValue ?? internal;
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useEffect(() => {
    const idx = options.findIndex((o) => o.value === current);
    const el = itemRefs.current[idx];
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [current, options]);

  const select = (next: string) => {
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = options.length - 1;
    else return;
    e.preventDefault();
    itemRefs.current[nextIdx]?.focus();
    select(options[nextIdx].value);
  };

  const sizeClass =
    size === "sm" ? "px-2.5 py-1 text-xs" : size === "lg" ? "px-4 py-2 text-sm" : "px-3.5 py-1.5 text-xs";

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      className={`relative inline-flex items-center rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 rounded-lg bg-white shadow-sm transition-all duration-200 ease-out dark:bg-zinc-800"
        style={{ left: indicator.left, width: indicator.width }}
      />
      {options.map((opt, idx) => {
        const active = opt.value === current;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => select(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative z-10 rounded-lg font-medium transition-colors focus:outline-none ${sizeClass} ${
              active ? "text-zinc-950 dark:text-zinc-50" : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
