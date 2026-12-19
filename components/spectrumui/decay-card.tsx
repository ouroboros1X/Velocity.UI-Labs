"use client";

import React, { useId, useState } from "react";

export interface DecayCardProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function DecayCard({
  title = "Organic Decay",
  subtitle = "Move pointer across surface to warp displacement",
  className = "",
}: DecayCardProps) {
  const filterId = useId().replace(/:/g, "");
  const [scale, setScale] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: ny * 12 });
    setScale(Math.min(34, Math.round(Math.hypot(nx, ny) * 52)));
  };

  const reset = () => {
    setScale(0);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`relative h-48 w-full max-w-xs cursor-crosshair overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-sm dark:border-zinc-800 ${className}`}
    >
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          filter: `url(#${filterId})`,
          transform: `translate(${tilt.x}px, ${tilt.y}px) scale(1.04)`,
          background:
            "radial-gradient(circle at 30% 25%, rgba(99,102,241,0.55), transparent 55%), radial-gradient(circle at 75% 80%, rgba(236,72,153,0.45), transparent 55%)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className="w-fit rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px]">
          displacement: {scale}px
        </span>
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-xs text-zinc-300">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
