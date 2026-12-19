"use client"

import * as React from "react"
import { Code2, Cpu, Globe, Layers, Pause, Play, Zap } from "lucide-react"

export interface OrbitIconRingProps {
  className?: string
}

const ICONS = [Code2, Cpu, Globe, Layers]

export function OrbitIconRing({ className = "" }: OrbitIconRingProps) {
  const [paused, setPaused] = React.useState(false)

  return (
    <div className={`relative flex flex-col items-center gap-3 p-4 ${className}`}>
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div className="absolute inset-2 rounded-full border border-dashed border-zinc-300 dark:border-zinc-700" />
        <div
          className={`absolute inset-0 ${paused ? "" : "animate-[spin_14s_linear_infinite]"}`}
        >
          {ICONS.map((Icon, i) => {
            const angle = (i * 360) / ICONS.length
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-sm"
                style={{
                  transform: `rotate(${angle}deg) translate(66px) rotate(-${angle}deg)`,
                }}
              >
                <Icon className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-200" />
              </div>
            )
          })}
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md">
          <Zap className="w-5 h-5" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
      >
        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        {paused ? "Resume orbit" : "Pause orbit"}
      </button>
    </div>
  )
}
