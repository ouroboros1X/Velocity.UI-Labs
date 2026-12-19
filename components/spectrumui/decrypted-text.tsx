"use client";

import React, { useEffect, useState } from "react";

export interface DecryptedTextProps {
  text?: string;
  className?: string;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

export function DecryptedText({
  text = "ENCRYPTED_REGISTRY_SYNC",
  className = "",
}: DecryptedTextProps) {
  const [display, setDisplay] = useState(text);
  const [run, setRun] = useState(0);

  useEffect(() => {
    let iteration = 0;
    const id = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === "_" || ch === " ") return ch;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      iteration += 0.5;
      if (iteration >= text.length) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
  }, [text, run]);

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-950 px-4 py-3 text-xs shadow-sm dark:border-zinc-800 ${className}`}>
      <code className="font-mono text-sm font-semibold tracking-wider text-emerald-400">{display}</code>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-md border border-zinc-800 px-2 py-1 text-[10px] text-zinc-400 hover:text-zinc-200"
      >
        Scramble
      </button>
    </div>
  );
}
