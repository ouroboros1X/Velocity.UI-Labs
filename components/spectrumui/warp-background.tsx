"use client";

import React from "react";

export interface WarpBackgroundProps {
  children?: React.ReactNode;
  perspective?: number;
  beamsPerSide?: number;
  gridColor?: string;
  className?: string;
}

export function WarpBackground({
  children,
  perspective = 120,
  beamsPerSide = 3,
  gridColor = "rgba(99, 102, 241, 0.28)",
  className = "",
}: WarpBackgroundProps) {
  const beamColors = ["#6366f1", "#06b6d4", "#ec4899", "#10b981"];

  const renderPlane = (positionClass: string, transform: string, seedOffset: number) => (
    <div
      className={`pointer-events-none absolute overflow-hidden ${positionClass}`}
      style={{
        transform,
        transformOrigin: "center",
        backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }}
    >
      {Array.from({ length: beamsPerSide }).map((_, idx) => {
        const left = `${((idx + 1) / (beamsPerSide + 1)) * 100}%`;
        const color = beamColors[(idx + seedOffset) % beamColors.length];
        const delay = `${((idx + seedOffset) * 0.45).toFixed(2)}s`;
        return (
          <span
            key={idx}
            className="absolute top-0 h-16 w-0.5 rounded-full"
            style={{
              left,
              background: `linear-gradient(to bottom, transparent, ${color})`,
              animation: "velocityWarpBeam 2.4s linear infinite",
              animationDelay: delay,
            }}
          />
        );
      })}
    </div>
  );

  return (
    <div
      className={`relative flex min-h-[220px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-6 text-white dark:border-zinc-800 ${className}`}
      style={{ perspective: `${perspective}px` }}
    >
      <style>{`
        @keyframes velocityWarpBeam {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(400%); opacity: 0; }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {renderPlane("inset-x-0 top-0 h-1/2", "rotateX(-72deg)", 0)}
        {renderPlane("inset-x-0 bottom-0 h-1/2", "rotateX(72deg)", 1)}
        {renderPlane("inset-y-0 left-0 w-1/2", "rotateY(72deg)", 2)}
        {renderPlane("inset-y-0 right-0 w-1/2", "rotateY(-72deg)", 3)}
      </div>
      <div className="relative z-10 rounded-xl border border-white/15 bg-zinc-950/80 px-5 py-4 text-center backdrop-blur-md">
        {children ?? (
          <div>
            <div className="text-sm font-semibold">3D Warp Tunnel</div>
            <p className="mt-1 text-xs text-zinc-400">Perspective grid planes with animated light beams.</p>
          </div>
        )}
      </div>
    </div>
  );
}
