"use client";

import React, { useState } from "react";

export interface WobbleTiltCardProps {
  title?: string;
  description?: string;
  className?: string;
}

export function WobbleTiltCard({
  title = "Elastic Wobble Surface",
  description = "Tracks pointer offset with subtle translation and inner scale.",
  className = "",
}: WobbleTiltCardProps) {
  const [pos, setPos] = useState({ x: 0, y: 0, hovering: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / 18;
        const y = (e.clientY - (r.top + r.height / 2)) / 18;
        setPos({ x, y, hovering: true });
      }}
      onPointerLeave={() => setPos({ x: 0, y: 0, hovering: false })}
      style={{
        transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) scale(${pos.hovering ? 1.02 : 1})`,
      }}
      className={`w-full max-w-xs rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-5 text-white shadow-lg transition-transform duration-150 ease-out ${className}`}
    >
      <h3 className="text-sm font-bold">{title}</h3>
      <p className="mt-1.5 text-xs text-indigo-100">{description}</p>
    </div>
  );
}
