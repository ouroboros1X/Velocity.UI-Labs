"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export interface MorphingTextProps {
  texts?: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
}

const DEFAULT_TEXTS = ["Velocity", "Components", "Composable", "Accessible", "Production"];

export function MorphingText({
  texts = DEFAULT_TEXTS,
  morphTime = 1.4,
  cooldownTime = 0.7,
  className = "",
}: MorphingTextProps) {
  const filterId = useId().replace(/:/g, "");
  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || texts.length === 0) return;
    let idx = 0;
    let time = Date.now();
    let morph = 0;
    let cooldown = cooldownTime;
    let raf = 0;

    const setStyles = (fraction: number) => {
      const t1 = text1Ref.current;
      const t2 = text2Ref.current;
      if (!t1 || !t2) return;
      const inv = 1 - fraction;
      t2.style.filter = `blur(${Math.min(8 / fraction - 8, 60)}px)`;
      t2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;
      t1.style.filter = `blur(${Math.min(8 / inv - 8, 60)}px)`;
      t1.style.opacity = `${Math.pow(inv, 0.4) * 100}%`;
      t1.textContent = texts[idx % texts.length];
      t2.textContent = texts[(idx + 1) % texts.length];
    };

    const tick = () => {
      const now = Date.now();
      const dt = (now - time) / 1000;
      time = now;
      cooldown -= dt;
      if (cooldown <= 0) {
        morph += dt;
        const frac = Math.min(1, Math.max(0.01, morph / morphTime));
        setStyles(frac);
        if (frac >= 1) {
          cooldown = cooldownTime;
          morph = 0;
          idx = (idx + 1) % texts.length;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [texts, morphTime, cooldownTime, paused]);

  return (
    <div className={`flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
      <div
        className="relative flex h-12 w-64 items-center justify-center text-center text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        style={{ filter: `url(#${filterId})` }}
      >
        <span ref={text1Ref} className="absolute inset-x-0 select-none">
          {texts[0]}
        </span>
        <span ref={text2Ref} className="absolute inset-x-0 select-none opacity-0">
          {texts[1 % texts.length]}
        </span>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
      >
        {paused ? "Resume morph" : "Pause morph"}
      </button>
    </div>
  );
}
