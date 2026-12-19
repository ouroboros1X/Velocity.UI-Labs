"use client";

import React, { useState } from "react";

export interface GradientMeshTextProps {
  text?: string;
  className?: string;
}

export function GradientMeshText({
  text = "Velocity Component Engine",
  className = "",
}: GradientMeshTextProps) {
  const [palette, setPalette] = useState<"indigo" | "emerald">("indigo");
  const grad =
    palette === "indigo"
      ? "linear-gradient(90deg, #6366f1, #ec4899, #06b6d4, #6366f1)"
      : "linear-gradient(90deg, #10b981, #06b6d4, #3b82f6, #10b981)";

  return (
    <div className={`inline-flex flex-col items-start gap-2.5 rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityGradFlow {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
      <span
        className="bg-clip-text text-2xl font-black tracking-tight text-transparent"
        style={{
          backgroundImage: grad,
          backgroundSize: "200% auto",
          animation: "velocityGradFlow 5s linear infinite",
        }}
      >
        {text}
      </span>
      <button
        type="button"
        onClick={() => setPalette((p) => (p === "indigo" ? "emerald" : "indigo"))}
        className="rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-800"
      >
        Palette: {palette}
      </button>
    </div>
  );
}
