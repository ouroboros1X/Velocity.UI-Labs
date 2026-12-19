"use client";

import React, { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from "lucide-react";

export interface ToggleButtonGroupProps {
  className?: string;
}

export function ToggleButtonGroup({ className = "" }: ToggleButtonGroupProps) {
  const [formats, setFormats] = useState<string[]>(["bold"]);
  const [align, setAlign] = useState<"left" | "center" | "right">("left");

  const toggleFormat = (key: string) =>
    setFormats((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  return (
    <div className={`inline-flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div role="group" aria-label="Text formatting" className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
        {[
          { id: "bold", icon: <Bold className="h-3.5 w-3.5" /> },
          { id: "italic", icon: <Italic className="h-3.5 w-3.5" /> },
          { id: "underline", icon: <Underline className="h-3.5 w-3.5" /> },
        ].map((item) => {
          const active = formats.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              aria-label={item.id}
              onClick={() => toggleFormat(item.id)}
              className={`rounded-lg p-2 transition ${
                active ? "bg-white text-indigo-600 shadow-xs dark:bg-zinc-800 dark:text-indigo-400" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              {item.icon}
            </button>
          );
        })}
      </div>

      <div role="radiogroup" aria-label="Text alignment" className="inline-flex rounded-xl border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
        {(
          [
            { id: "left", icon: <AlignLeft className="h-3.5 w-3.5" /> },
            { id: "center", icon: <AlignCenter className="h-3.5 w-3.5" /> },
            { id: "right", icon: <AlignRight className="h-3.5 w-3.5" /> },
          ] as const
        ).map((item) => {
          const active = align === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`Align ${item.id}`}
              onClick={() => setAlign(item.id)}
              className={`rounded-lg p-2 transition ${
                active ? "bg-white text-indigo-600 shadow-xs dark:bg-zinc-800 dark:text-indigo-400" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
