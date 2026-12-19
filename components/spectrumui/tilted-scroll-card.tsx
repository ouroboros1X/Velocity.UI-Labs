"use client";

import React, { useState } from "react";

export interface TiltedScrollCardProps {
  title?: string;
  badge?: string;
  className?: string;
}

export function TiltedScrollCard({
  title = "Velocity Engine",
  badge = "3D Perspective",
  className = "",
}: TiltedScrollCardProps) {
  const [rot, setRot] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setRot({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div style={{ perspective: "900px" }} className={`inline-block ${className}`}>
      <div
        onPointerMove={onMove}
        onPointerLeave={() => setRot({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        style={{
          transform: `rotateX(${rot.rx.toFixed(1)}deg) rotateY(${rot.ry.toFixed(1)}deg)`,
        }}
        className="relative h-44 w-72 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white shadow-xl transition-transform duration-150 ease-out dark:border-zinc-800"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${rot.gx}% ${rot.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
          }}
        />
        <span className="inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium">
          {badge}
        </span>
        <div className="mt-10 text-base font-semibold tracking-tight">{title}</div>
        <p className="mt-1 text-xs text-zinc-400">Pointer-tracked tilt with specular glare.</p>
      </div>
    </div>
  );
}
