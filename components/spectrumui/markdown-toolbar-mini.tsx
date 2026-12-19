"use client";

import React, { useState } from "react";
import { Bold, Code2, Eye, Italic, List, Quote } from "lucide-react";

export interface MarkdownToolbarMiniProps {
  className?: string;
}

export function MarkdownToolbarMini({ className = "" }: MarkdownToolbarMiniProps) {
  const [text, setText] = useState("## Release Notes\nShip **standalone** components with `npx velocity-ui add`.");
  const [preview, setPreview] = useState(false);

  const appendSnippet = (snippet: string) => {
    setText((prev) => `${prev}\n${snippet}`);
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Bold"
            onClick={() => appendSnippet("**bold text**")}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Italic"
            onClick={() => appendSnippet("_italic text_")}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Code"
            onClick={() => appendSnippet("`inline_code()`")}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Code2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Quote"
            onClick={() => appendSnippet("> Callout quote")}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Quote className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="List"
            onClick={() => appendSnippet("- List item")}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium ${
            preview
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300"
          }`}
        >
          <Eye className="h-3 w-3" />
          {preview ? "Edit" : "Preview"}
        </button>
      </div>

      {preview ? (
        <div className="min-h-[96px] space-y-1 p-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
          {text.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      ) : (
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full resize-none bg-transparent p-3 font-mono text-xs outline-none"
        />
      )}
    </div>
  );
}
