"use client";

import React, { useState } from "react";

export interface FloatingLabelFieldProps {
  label?: string;
  defaultValue?: string;
  className?: string;
}

export function FloatingLabelField({
  label = "Workspace Slug",
  defaultValue = "velocity-core",
  className = "",
}: FloatingLabelFieldProps) {
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const raised = focused || value.length > 0;
  const invalid = value.includes(" ");

  return (
    <div className={`w-full max-w-xs space-y-1.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="relative">
        <input
          type="text"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          className={`w-full rounded-xl border bg-transparent px-3 pt-4 pb-1.5 text-zinc-900 outline-none transition dark:text-zinc-100 ${
            invalid
              ? "border-rose-500"
              : focused
                ? "border-indigo-500 ring-2 ring-indigo-500/20"
                : "border-zinc-200 dark:border-zinc-800"
          }`}
        />
        <label
          className={`pointer-events-none absolute left-3 transition-all duration-150 ${
            raised
              ? "top-1 text-[10px] font-medium text-indigo-600 dark:text-indigo-400"
              : "top-3 text-xs text-zinc-400"
          }`}
        >
          {label}
        </label>
      </div>
      <p className={`text-[11px] ${invalid ? "text-rose-500" : "text-zinc-400"}`}>
        {invalid ? "Slugs cannot contain spaces." : "Lowercase letters and hyphens only."}
      </p>
    </div>
  );
}
