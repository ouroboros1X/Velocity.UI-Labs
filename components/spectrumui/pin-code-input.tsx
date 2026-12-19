"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

export interface PinCodeInputProps {
  className?: string;
}

export function PinCodeInput({ className = "" }: PinCodeInputProps) {
  const [digits, setDigits] = useState(["4", "2", "9", "0"]);
  const [masked, setMasked] = useState(true);

  const setDigit = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    setDigits((prev) => prev.map((d, i) => (i === idx ? clean : d)));
  };

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Lock className="h-3.5 w-3.5 text-emerald-500" />
          Security PIN
        </span>
        <button
          type="button"
          onClick={() => setMasked((m) => !m)}
          aria-label={masked ? "Show PIN" : "Hide PIN"}
          className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          {masked ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {digits.map((d, idx) => (
          <input
            key={idx}
            type={masked ? "password" : "text"}
            inputMode="numeric"
            maxLength={1}
            aria-label={`PIN digit ${idx + 1}`}
            value={d}
            onChange={(e) => setDigit(idx, e.target.value)}
            className="h-11 rounded-xl border border-zinc-200 bg-zinc-50 text-center font-mono text-base font-bold outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        ))}
      </div>

      <div className="mt-3 flex justify-between text-[11px] text-zinc-500">
        <span>{digits.every(Boolean) ? "4 digits entered" : "Enter 4 digits"}</span>
        <button
          type="button"
          onClick={() => setDigits(["", "", "", ""])}
          className="font-medium text-emerald-600 hover:underline dark:text-emerald-400"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
