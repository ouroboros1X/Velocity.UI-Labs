"use client";

import React, { useState } from "react";

export interface ShinyTextProps {
  text?: string;
  className?: string;
}

export function ShinyText({
  text = "Introducing Velocity UI 2.0",
  className = "",
}: ShinyTextProps) {
  const [speed, setSpeed] = useState<"normal" | "fast">("normal");

  return (
    <div className={`inline-flex flex-col items-start gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 px-5 py-4 shadow-sm dark:border-zinc-800 ${className}`}>
      <style>{`
        @keyframes velocityShinySweep {
          0% { background-position: 100%; }
          100% { background-position: -100%; }
        }
      `}</style>
      <span
        className="bg-clip-text text-xl font-bold tracking-tight text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(255,255,255,0.45) 40%, rgba(255,255,255,0.98) 50%, rgba(255,255,255,0.45) 60%)",
          backgroundSize: "200% 100%",
          animation: `velocityShinySweep ${speed === "fast" ? "1.6s" : "3.4s"} linear infinite`,
        }}
      >
        {text}
      </span>
      <button
        type="button"
        onClick={() => setSpeed((s) => (s === "normal" ? "fast" : "normal"))}
        className="rounded-md border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400 hover:text-zinc-200"
      >
        Speed: {speed}
      </button>
    </div>
  );
}
