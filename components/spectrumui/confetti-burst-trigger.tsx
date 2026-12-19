"use client";

import React, { useRef, useState } from "react";

export interface ConfettiBurstTriggerProps {
  label?: string;
  className?: string;
}

export function ConfettiBurstTrigger({
  label = "Launch Confetti",
  className = "",
}: ConfettiBurstTriggerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);

  const fire = () => {
    setCount((c) => c + 1);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = ["#6366f1", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];
    const particles = Array.from({ length: 40 }).map(() => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const speed = 3 + Math.random() * 4.5;
      return {
        x: canvas.width / 2,
        y: canvas.height - 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3 + Math.random() * 3,
        alpha: 1,
      };
    });

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.alpha -= 0.018;
        if (p.alpha > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <div className={`relative flex h-40 w-full max-w-xs flex-col items-center justify-end overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <canvas ref={canvasRef} width={280} height={150} className="pointer-events-none absolute inset-0 h-full w-full" />
      <button
        type="button"
        onClick={fire}
        className="relative z-10 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 active:scale-95"
      >
        {label} ({count})
      </button>
    </div>
  );
}
