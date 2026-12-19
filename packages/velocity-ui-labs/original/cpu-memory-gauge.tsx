"use client";

import React, { useState } from "react";
import { Cpu } from "lucide-react";

export interface CpuMemoryGaugeProps {
  className?: string;
}

const PROFILES = {
  Idle: { cpu: 14, ram: 32 },
  Build: { cpu: 68, ram: 64 },
  Peak: { cpu: 91, ram: 86 },
} as const;

type Profile = keyof typeof PROFILES;

export function CpuMemoryGauge({ className = "" }: CpuMemoryGaugeProps) {
  const [profile, setProfile] = useState<Profile>("Build");
  const stats = PROFILES[profile];

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Cpu className="h-4 w-4 text-sky-500" />
          Container Load
        </span>
        <div className="flex gap-1">
          {(Object.keys(PROFILES) as Profile[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProfile(p)}
              className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                profile === p
                  ? "bg-sky-600 text-white"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <div>
          <div className="flex justify-between text-[11px]">
            <span>CPU</span>
            <span className="font-mono font-semibold">{stats.cpu}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full rounded-full bg-sky-500 transition-all" style={{ width: `${stats.cpu}%` }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px]">
            <span>Memory</span>
            <span className="font-mono font-semibold">{stats.ram}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${stats.ram}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
