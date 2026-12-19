"use client";

import React, { useMemo, useState } from "react";

export interface JsonInputEditorProps {
  defaultValue?: string;
  label?: string;
  className?: string;
}

const SAMPLE_JSON = JSON.stringify(
  { name: "velocity-ui-labs", version: "0.1.0", exports: ["./button", "./dialog"], strict: true },
  null,
  2,
);

export function JsonInputEditor({
  defaultValue = SAMPLE_JSON,
  label = "Configuration JSON",
  className = "",
}: JsonInputEditorProps) {
  const [value, setValue] = useState(defaultValue);

  const validation = useMemo(() => {
    try {
      JSON.parse(value);
      return { valid: true as const, error: null };
    } catch (err) {
      return { valid: false as const, error: err instanceof Error ? err.message : "Invalid JSON" };
    }
  }, [value]);

  const formatJson = () => {
    try {
      setValue(JSON.stringify(JSON.parse(value), null, 2));
    } catch {
      // keep current invalid text so user can fix it
    }
  };

  return (
    <div className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">{label}</span>
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
              validation.valid
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
            }`}
          >
            {validation.valid ? "Valid JSON" : "Syntax Error"}
          </span>
          <button
            type="button"
            disabled={!validation.valid}
            onClick={formatJson}
            className="rounded-lg border border-zinc-200 px-2 py-0.5 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            Prettify
          </button>
        </div>
      </div>

      <textarea
        rows={6}
        spellCheck={false}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`w-full resize-y rounded-xl border bg-zinc-50 p-3 font-mono text-[11px] leading-relaxed text-zinc-900 outline-none dark:bg-zinc-900 dark:text-zinc-100 ${
          validation.valid ? "border-zinc-200 focus:border-indigo-500 dark:border-zinc-800" : "border-rose-500"
        }`}
      />
      {!validation.valid && <p className="mt-1.5 font-mono text-[10px] text-rose-500">{validation.error}</p>}
    </div>
  );
}
