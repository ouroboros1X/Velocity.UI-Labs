"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, Folder } from "lucide-react";

export interface FileTreeMiniProps {
  className?: string;
}

const FILES = ["page.tsx", "catalog.ts", "previews.ts"];

export function FileTreeMini({ className = "" }: FileTreeMiniProps) {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState("catalog.ts");

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-3 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900"
      >
        {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        <Folder className="h-3.5 w-3.5 text-amber-500" />
        <span>app/</span>
      </button>

      {open && (
        <div className="mt-1 space-y-0.5 pl-5">
          {FILES.map((file) => (
            <button
              key={file}
              type="button"
              onClick={() => setActive(file)}
              className={`flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left font-mono text-[11px] transition ${
                active === file
                  ? "bg-indigo-500/15 font-semibold text-indigo-600 dark:text-indigo-400"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              }`}
            >
              <FileCode2 className="h-3.5 w-3.5" />
              {file}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
