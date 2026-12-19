"use client";

import React, { useMemo, useState } from "react";
import { Check, Palette } from "lucide-react";

export interface ColorPaletteExtractorProps {
  className?: string;
}

function adjustHex(hex: string, factor: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#6366f1";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mix = (c: number) =>
    Math.max(0, Math.min(255, Math.round(factor >= 0 ? c + (255 - c) * factor : c * (1 + factor))));
  return (
    "#" +
    [mix(r), mix(g), mix(b)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function ColorPaletteExtractor({ className = "" }: ColorPaletteExtractorProps) {
  const [base, setBase] = useState("#6366f1");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const stops = useMemo(
    () => [
      { label: "100", hex: adjustHex(base, 0.72) },
      { label: "300", hex: adjustHex(base, 0.38) },
      { label: "500", hex: base },
      { label: "700", hex: adjustHex(base, -0.3) },
      { label: "900", hex: adjustHex(base, -0.58) },
    ],
    [base]
  );

  const copyStop = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1300);
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Palette className="h-4 w-4 text-indigo-500" />
          <span>Shade Scale Generator</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={base}
            onChange={(e) => setBase(e.target.value)}
            aria-label="Base color"
            className="h-6 w-7 cursor-pointer rounded border border-zinc-200 bg-transparent dark:border-zinc-700"
          />
          <span className="font-mono text-xs">{base}</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {stops.map((stop) => (
          <button
            key={stop.label}
            type="button"
            onClick={() => copyStop(stop.hex)}
            className="group text-left"
          >
            <div
              className="flex h-14 items-center justify-center rounded-xl border border-black/10 transition group-hover:scale-[1.03]"
              style={{ backgroundColor: stop.hex }}
            >
              {copiedHex === stop.hex && <Check className="h-4 w-4 text-white drop-shadow" />}
            </div>
            <div className="mt-1 text-[10px] font-semibold">{stop.label}</div>
            <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{stop.hex}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
