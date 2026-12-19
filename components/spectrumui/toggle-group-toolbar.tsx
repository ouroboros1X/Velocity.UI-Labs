"use client";

import React, { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic } from "lucide-react";

export interface ToggleGroupToolbarProps {
  className?: string;
}

export function ToggleGroupToolbar({ className = "" }: ToggleGroupToolbarProps) {
  const [align, setAlign] = useState<"left" | "center" | "right">("left");
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-1 border-b border-zinc-200 pb-2.5 dark:border-zinc-800">
        {(
          [
            { key: "left", icon: AlignLeft },
            { key: "center", icon: AlignCenter },
            { key: "right", icon: AlignRight },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              aria-label={`Align ${item.key}`}
              onClick={() => setAlign(item.key)}
              className={`rounded-md p-1.5 ${
                align === item.key
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          );
        })}
        <span className="mx-1 h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
        <button
          type="button"
          aria-label="Bold"
          onClick={() => setBold((b) => !b)}
          className={`rounded-md p-1.5 ${
            bold ? "bg-indigo-600 text-white" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          }`}
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Italic"
          onClick={() => setItalic((i) => !i)}
          className={`rounded-md p-1.5 ${
            italic ? "bg-indigo-600 text-white" : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          }`}
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
      </div>

      <p
        className={`pt-2.5 ${bold ? "font-bold" : ""} ${italic ? "italic" : ""}`}
        style={{ textAlign: align }}
      >
        Formatted preview paragraph
      </p>
    </div>
  );
}
