"use client";

import React, { useState } from "react";

export interface RingProgressSection {
  value: number;
  color: string;
  label: string;
}

export interface RingProgressProps {
  size?: number;
  thickness?: number;
  sections?: RingProgressSection[];
  className?: string;
}

const DEFAULT_SECTIONS: RingProgressSection[] = [
  { value: 42, color: "#6366f1", label: "Components" },
  { value: 28, color: "#10b981", label: "Blocks" },
  { value: 16, color: "#f59e0b", label: "Docs" },
];

export function RingProgress({
  size = 132,
  thickness = 14,
  sections = DEFAULT_SECTIONS,
  className = "",
}: RingProgressProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = sections.reduce((sum, s) => sum + s.value, 0);

  let cumulative = 0;
  const activeSection = hovered !== null ? sections[hovered] : null;

  return (
    <div className={`inline-flex items-center gap-5 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={thickness}
            className="text-zinc-100 dark:text-zinc-900"
          />
          {sections.map((section, idx) => {
            const dash = (section.value / 100) * circumference;
            const offset = -(cumulative / 100) * circumference;
            cumulative += section.value;
            const isActive = hovered === idx;
            return (
              <circle
                key={section.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={section.color}
                strokeWidth={isActive ? thickness + 3 : thickness}
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer transition-all duration-200"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
            {activeSection ? `${activeSection.value}%` : `${total}%`}
          </span>
          <span className="text-[10px] font-medium text-zinc-500">
            {activeSection ? activeSection.label : "Allocated"}
          </span>
        </div>
      </div>

      <div className="space-y-1.5 text-xs">
        {sections.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={`flex w-full items-center justify-between gap-4 rounded-lg px-2 py-1 text-left transition ${
              hovered === idx ? "bg-zinc-100 dark:bg-zinc-900" : ""
            }`}
          >
            <span className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {s.label}
            </span>
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{s.value}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
