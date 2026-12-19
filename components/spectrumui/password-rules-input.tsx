"use client";

import React, { useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";

export interface PasswordRulesInputProps {
  defaultValue?: string;
  className?: string;
}

export function PasswordRulesInput({
  defaultValue = "Velocity#2026",
  className = "",
}: PasswordRulesInputProps) {
  const [value, setValue] = useState(defaultValue);
  const [visible, setVisible] = useState(false);

  const rules = [
    { label: "8+ characters", ok: value.length >= 8 },
    { label: "Uppercase letter", ok: /[A-Z]/.test(value) },
    { label: "Number", ok: /\d/.test(value) },
    { label: "Special symbol", ok: /[^A-Za-z0-9]/.test(value) },
  ];
  const score = rules.filter((r) => r.ok).length;

  return (
    <div className={`w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <label className="block font-medium text-zinc-700 dark:text-zinc-300">Password</label>
      <div className="relative flex items-center">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-9 pl-3 font-mono text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-colors ${
              i < score ? (score >= 4 ? "bg-emerald-500" : score >= 2 ? "bg-amber-500" : "bg-rose-500") : "bg-zinc-200 dark:bg-zinc-800"
            }`}
          />
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-1 pt-0.5 text-[11px]">
        {rules.map((r) => (
          <li key={r.label} className={`flex items-center gap-1 ${r.ok ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400"}`}>
            <Check className="h-3 w-3" />
            <span>{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
