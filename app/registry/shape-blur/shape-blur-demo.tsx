"use client"
import * as React from "react"
import { ShapeBlur } from "@/components/spectrumui/shape-blur"
export default function ShapeBlurDemo() {
  const [blur, setBlur] = React.useState(10)
  return <div className="w-full max-w-md space-y-4">
    <ShapeBlur maxBlur={blur} className="grid h-44 place-items-center rounded-xl border border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
      <svg viewBox="0 0 180 80" className="h-20 w-48 text-orange-500" role="img" aria-label="Geometric Velocity mark">
        <path fill="currentColor" d="M8 8h43l35 61H43zM79 8h41L94 50 73 15zM131 8h41l-26 42h-41z" />
      </svg>
    </ShapeBlur>
    <label className="flex items-center gap-3 text-sm">Maximum blur
      <input type="range" min={0} max={24} value={blur} onChange={e => setBlur(Number(e.target.value))} />
      <span>{blur}px</span>
    </label>
  </div>
}
