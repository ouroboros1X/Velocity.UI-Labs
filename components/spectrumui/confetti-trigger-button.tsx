"use client";

import React, { useState } from "react";
import { PartyPopper } from "lucide-react";

export interface ConfettiTriggerButtonProps {
  className?: string;
}

const BURST_COLORS = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7"];

export function ConfettiTriggerButton({ className = "" }: ConfettiTriggerButtonProps) {
  const [count, setCount] = useState(0);
  const [bursting, setBursting] = useState(false);

  const trigger = () => {
    setCount((c) => c + 1);
    setBursting(true);
    setTimeout(() => setBursting(false), 500);
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {bursting && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {BURST_COLORS.map((color, idx) => {
            const angle = (idx / BURST_COLORS.length) * Math.PI * 2;
            const tx = Math.round(Math.cos(angle) * 38);
            const ty = Math.round(Math.sin(angle) * 28);
            return (
              <span
                key={color}
                className="absolute h-2 w-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: color,
                  transform: `translate(${tx}px, ${ty}px) scale(1.1)`,
                  opacity: 0.9,
                }}
              />
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={trigger}
        className="relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition active:scale-95 hover:from-indigo-500 hover:to-violet-500"
      >
        <PartyPopper className="h-4 w-4" />
        <span>Celebrate Launch</span>
        <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[10px]">
          {count}
        </span>
      </button>
    </div>
  );
}
