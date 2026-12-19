"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, KeyRound, RotateCcw } from "lucide-react";

export interface OtpCountdownInputProps {
  className?: string;
}

export function OtpCountdownInput({ className = "" }: OtpCountdownInputProps) {
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [secondsLeft]);

  const updateDigit = (idx: number, raw: string) => {
    const val = raw.replace(/\D/g, "").slice(-1);
    setVerified(false);
    setDigits((prev) => prev.map((d, i) => (i === idx ? val : d)));
  };

  const complete = digits.every((d) => d.length === 1);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <KeyRound className="h-4 w-4 text-indigo-500" />
          <span>2FA Verification Code</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {secondsLeft > 0 ? `00:${String(secondsLeft).padStart(2, "0")}` : "Expired"}
        </span>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {digits.map((digit, idx) => (
          <input
            key={idx}
            type="text"
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${idx + 1}`}
            value={digit}
            onChange={(e) => updateDigit(idx, e.target.value)}
            className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 text-center font-mono text-base font-bold outline-none transition focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            setSecondsLeft(45);
            setVerified(false);
          }}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <RotateCcw className="h-3 w-3" />
          Resend code
        </button>

        <button
          type="button"
          disabled={!complete}
          onClick={() => setVerified(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
        >
          {verified && <CheckCircle2 className="h-3.5 w-3.5" />}
          {verified ? "Verified" : "Verify"}
        </button>
      </div>
    </div>
  );
}
