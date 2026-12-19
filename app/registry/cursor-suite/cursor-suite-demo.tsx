"use client"

import * as React from "react"
import { CursorSuite, type CursorSuiteMode } from "@/components/spectrumui/cursor-suite"

const modes: CursorSuiteMode[] = [
  "drafting",
  "glass",
  "gyroscope",
  "collaborator",
  "smooth",
  "confetti",
  "ascii",
  "blob",
  "target",
  "crosshair",
  "pixel",
  "ghost",
]

export default function CursorSuiteDemo() {
  const [mode, setMode] = React.useState<CursorSuiteMode>("drafting")

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <CursorSuite mode={mode} className="grid h-64 place-items-center bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 dark:from-neutral-900 dark:to-neutral-950">
        <div className="text-center">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Cursor Mode: <span className="capitalize">{mode}</span>
          </p>
          {(mode === "target" || mode === "crosshair") && <button type="button" className="my-2 rounded border border-neutral-400 px-3 py-1 text-xs" onClick={() => setMode("smooth")}>Inspect this button</button>}
          <p className="mt-1 text-xs text-neutral-500">
            {mode === "drafting"
              ? "Move cursor and drag anywhere inside to measure dimensions"
              : mode === "blob" ? "Move to stretch the liquid cursor; click to release droplets"
              : "Move pointer across this canvas to test scoped cursor tracking"}
          </p>
        </div>
      </CursorSuite>
    </div>
  )
}
