"use client";

import React, { useState } from "react";

export interface BorderBeamCardProps {
  title?: string;
  description?: string;
  className?: string;
}

export function BorderBeamCard({
  title = "Perimeter Light Beam",
  description = "Continuous luminous trace around a crisp card frame.",
  className = "",
}: BorderBeamCardProps) {
  const [fast, setFast] = useState(false);

  return (
    <div className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-white p-[1.5px] shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <style>{`
        @keyframes velocityPerimeterBeam {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[90%]"
        style={{
          background: "conic-gradient(from 0deg, transparent 82%, #06b6d4 92%, #6366f1 98%, transparent 100%)",
          animation: `velocityPerimeterBeam ${fast ? "2s" : "4.5s"} linear infinite`,
        }}
      />
      <div className="relative rounded-[14.5px] bg-white p-5 text-xs dark:bg-zinc-950">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">{description}</p>
        <button
          type="button"
          onClick={() => setFast((f) => !f)}
          className="mt-3 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          Speed: {fast ? "2s" : "4.5s"}
        </button>
      </div>
    </div>
  );
}
