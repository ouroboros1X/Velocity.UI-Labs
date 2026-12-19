"use client"

import * as React from "react"
import { ShaderReveal, type ShaderRevealMode } from "@/components/spectrumui/shader-reveal"

const modes: ShaderRevealMode[] = ["glass-lens", "svg-mask", "pixel-sweep", "ember-burn", "pond-ripple"]

export default function ShaderRevealDemo() {
  const [mode, setMode] = React.useState<ShaderRevealMode>("glass-lens")

  return (
    <div className="mx-auto w-full max-w-lg space-y-3">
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
      <ShaderReveal
        mode={mode}
        className="h-60 w-full"
        baseLayer={
          <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-100 p-6 text-center dark:bg-neutral-900">
            <span className="rounded-full border border-neutral-300 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-500 dark:border-neutral-700">
              Wireframe Spec
            </span>
            <h3 className="mt-3 text-lg font-bold text-neutral-900 dark:text-neutral-100">
              Move pointer to inspect layer
            </h3>
            <p className="mt-1 text-xs text-neutral-500">Interactive dual-layer SVG &amp; lens mask</p>
          </div>
        }
        revealLayer={
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-600 via-indigo-600 to-purple-700 p-6 text-center text-white">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest">
              Rendered Shader
            </span>
            <h3 className="mt-3 text-lg font-bold">High-contrast Production Surface</h3>
            <p className="mt-1 text-xs text-sky-100">Clean composable mask reveal with zero external assets</p>
          </div>
        }
      />
    </div>
  )
}
