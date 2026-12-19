"use client";

import React, { useMemo, useState } from "react";
import { Check, Eye, EyeOff, RefreshCw, ShieldCheck } from "lucide-react";

export interface PasswordStrengthMeterProps {
  className?: string;
}

export function PasswordStrengthMeter({ className = "" }: PasswordStrengthMeterProps) {
  const [password, setPassword] = useState("Vel0city!2026");
  const [visible, setVisible] = useState(false);

  const checks = useMemo(
    () => [
      { label: "10+ characters", pass: password.length >= 10 },
      { label: "Uppercase & lowercase", pass: /[A-Z]/.test(password) && /[a-z]/.test(password) },
      { label: "Contains number", pass: /\d/.test(password) },
      { label: "Special symbol", pass: /[^A-Za-z0-9]/.test(password) },
    ],
    [password]
  );

  const score = checks.filter((c) => c.pass).length;
  const label = score <= 1 ? "Weak" : score === 2 ? "Fair" : score === 3 ? "Strong" : "Very Strong";

  const generateStrong = () => {
    setPassword("V3l0city#Edge!94");
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Password Strength Analyzer</span>
        </div>
        <button
          type="button"
          onClick={generateStrong}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 hover:underline dark:text-emerald-400"
        >
          <RefreshCw className="h-3 w-3" />
          Generate
        </button>
      </div>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password..."
          className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-3 pr-9 font-mono text-xs outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`h-1.5 flex-1 rounded-full transition ${
              score >= step
                ? score >= 4
                  ? "bg-emerald-500"
                  : score === 3
                  ? "bg-sky-500"
                  : "bg-amber-500"
                : "bg-zinc-200 dark:bg-zinc-800"
            }`}
          />
        ))}
        <span className="ml-1.5 text-[11px] font-semibold">{label}</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {checks.map((c) => (
          <div
            key={c.label}
            className={`flex items-center gap-1.5 text-[11px] ${
              c.pass ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400"
            }`}
          >
            <Check className="h-3 w-3 shrink-0" />
            <span>{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
