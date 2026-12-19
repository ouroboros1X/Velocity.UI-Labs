"use client";

import React, { useEffect, useRef, useState } from "react";

export interface ScratchToRevealProps {
  secret?: string;
  className?: string;
}

export function ScratchToReveal({ secret = "VELOCITY-20", className = "" }: ScratchToRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  const initCover = () => {
    setRevealed(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#4f46e5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#e0e7ff";
    ctx.font = "600 12px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Scratch here to reveal", canvas.width / 2, canvas.height / 2 + 4);
  };

  useEffect(() => {
    initCover();
  }, []);

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * canvas.width;
    const y = ((e.clientY - r.top) / r.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className={`inline-flex flex-col items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="relative h-24 w-56 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <span className="text-[10px] text-zinc-500">Promo Code</span>
          <span className="font-mono text-lg font-bold tracking-wider text-emerald-600 dark:text-emerald-400">{secret}</span>
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={224}
            height={96}
            onPointerDown={scratch}
            onPointerMove={scratch}
            className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
          />
        )}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] dark:border-zinc-800"
        >
          Reveal
        </button>
        <button
          type="button"
          onClick={initCover}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] dark:border-zinc-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
