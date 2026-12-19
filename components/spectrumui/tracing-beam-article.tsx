"use client";

import React, { useState } from "react";

export interface TracingBeamArticleProps {
  className?: string;
}

const SECTIONS = [
  { id: "discover", title: "1. Ecosystem Discovery", body: "Audit missing interaction patterns across 10 UI ecosystems." },
  { id: "build", title: "2. Original Engineering", body: "Author clean React + TypeScript modules with dark mode support." },
  { id: "verify", title: "3. Registry & MCP Sync", body: "Validate types, examples, and MCP discovery end-to-end." },
];

export function TracingBeamArticle({ className = "" }: TracingBeamArticleProps) {
  const [step, setStep] = useState(1);
  const progress = ((step + 1) / SECTIONS.length) * 100;

  return (
    <div className={`relative w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 pl-9 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="absolute top-5 bottom-5 left-4 w-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="w-full rounded-full bg-gradient-to-b from-indigo-500 to-cyan-400 transition-all duration-300"
          style={{ height: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {SECTIONS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(idx)}
            className={`block w-full rounded-xl p-2 text-left transition ${
              idx <= step ? "bg-indigo-500/5" : "opacity-60 hover:opacity-100"
            }`}
          >
            <div className="font-semibold text-zinc-900 dark:text-zinc-100">{s.title}</div>
            <p className="mt-0.5 text-zinc-500 dark:text-zinc-400">{s.body}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
