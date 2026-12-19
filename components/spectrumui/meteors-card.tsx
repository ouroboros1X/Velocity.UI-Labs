"use client";

import React from "react";

export interface MeteorsCardProps {
  title?: string;
  description?: string;
  count?: number;
  className?: string;
}

export function MeteorsCard({
  title = "Meteor Shower",
  description = "Diagonal cosmic streaks animated with pure CSS transforms.",
  count = 10,
  className = "",
}: MeteorsCardProps) {
  return (
    <div className={`relative h-44 w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white shadow-lg ${className}`}>
      <style>{`
        @keyframes velocityMeteorFall {
          0% { transform: rotate(215deg) translateX(0); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: rotate(215deg) translateX(-280px); opacity: 0; }
        }
      `}</style>
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-0.5 w-12 rounded-full bg-gradient-to-r from-indigo-400 to-transparent"
          style={{
            left: `${(idx * 13) % 95}%`,
            animation: `velocityMeteorFall ${(2.2 + (idx % 4) * 0.6).toFixed(1)}s linear infinite`,
            animationDelay: `${((idx * 0.35) % 2).toFixed(2)}s`,
          }}
        />
      ))}
      <div className="relative z-10 flex h-full flex-col justify-end">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-zinc-400">{description}</p>
      </div>
    </div>
  );
}
