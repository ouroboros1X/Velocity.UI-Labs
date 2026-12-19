"use client";

import React, { useState } from "react";

export interface DirectionAwareCardProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

type Edge = "top" | "right" | "bottom" | "left";

export function DirectionAwareCard({
  title = "Directional Hover",
  subtitle = "Overlay enters from whichever edge your cursor crossed.",
  className = "",
}: DirectionAwareCardProps) {
  const [edge, setEdge] = useState<Edge>("bottom");
  const [inside, setInside] = useState(false);

  const detectEdge = (e: React.PointerEvent<HTMLDivElement>): Edge => {
    const r = e.currentTarget.getBoundingClientRect();
    const w = r.width;
    const h = r.height;
    const x = (e.clientX - r.left - w / 2) * (w > h ? h / w : 1);
    const y = (e.clientY - r.top - h / 2) * (h > w ? w / h : 1);
    const d = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
    return (["top", "right", "bottom", "left"] as Edge[])[d];
  };

  const hiddenTransform: Record<Edge, string> = {
    top: "translateY(-100%)",
    right: "translateX(100%)",
    bottom: "translateY(100%)",
    left: "translateX(-100%)",
  };

  return (
    <div
      onPointerEnter={(e) => {
        setEdge(detectEdge(e));
        setInside(true);
      }}
      onPointerLeave={(e) => {
        setEdge(detectEdge(e));
        setInside(false);
      }}
      className={`relative h-44 w-72 cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-indigo-500/20 via-zinc-900 to-zinc-950 p-5 text-white shadow-sm dark:border-zinc-800 ${className}`}
    >
      <div className="flex h-full flex-col justify-end">
        <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-300">Edge: {edge}</span>
        <div className="mt-1 text-sm font-semibold">{title}</div>
      </div>

      <div
        className="absolute inset-0 flex flex-col justify-end bg-zinc-950/90 p-5 transition-transform duration-200 ease-out"
        style={{ transform: inside ? "translate(0, 0)" : hiddenTransform[edge] }}
      >
        <div className="text-sm font-semibold text-white">{title}</div>
        <p className="mt-1 text-xs text-zinc-300">{subtitle}</p>
      </div>
    </div>
  );
}
