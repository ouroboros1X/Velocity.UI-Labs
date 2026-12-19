"use client"

import * as React from "react"

export interface KeycapSpec {
  code: string
  label: string
  wide?: boolean
}

export interface PixelKeycapRowProps extends React.HTMLAttributes<HTMLDivElement> {
  keys?: KeycapSpec[]
}

const DEFAULT_KEYS: KeycapSpec[] = [
  { code: "Meta", label: "⌘" },
  { code: "Shift", label: "⇧", wide: true },
  { code: "k", label: "K" },
  { code: " ", label: "SPACE", wide: true },
  { code: "Enter", label: "↵" },
]

/** Tactile mechanical 3D keycap deck that physically depresses on pointer press or real physical keyboard input. */
export function PixelKeycapRow({ keys = DEFAULT_KEYS, className, ...props }: PixelKeycapRowProps) {
  const [pressed, setPressed] = React.useState<Set<string>>(() => new Set())
  const [lastHit, setLastHit] = React.useState<string>("Press a keycap")

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const match = keys.find((k) => k.code.toLowerCase() === e.key.toLowerCase())
      if (!match) return
      setLastHit(`Key pressed: ${match.label}`)
      setPressed((p) => new Set(p).add(match.code))
    }
    const up = (e: KeyboardEvent) => {
      const match = keys.find((k) => k.code.toLowerCase() === e.key.toLowerCase())
      if (!match) return
      setPressed((p) => {
        const next = new Set(p)
        next.delete(match.code)
        return next
      })
    }
    window.addEventListener("keydown", down)
    window.addEventListener("keyup", up)
    return () => {
      window.removeEventListener("keydown", down)
      window.removeEventListener("keyup", up)
    }
  }, [keys])

  return (
    <div
      className={[
        "inline-flex flex-col items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-100 p-5 dark:border-neutral-800 dark:bg-neutral-900",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {keys.map((k) => {
          const isDown = pressed.has(k.code)
          return (
            <button
              key={k.code}
              type="button"
              onPointerDown={() => {
                setLastHit(`Clicked: ${k.label}`)
                setPressed((p) => new Set(p).add(k.code))
              }}
              onPointerUp={() =>
                setPressed((p) => {
                  const next = new Set(p)
                  next.delete(k.code)
                  return next
                })
              }
              onPointerLeave={() =>
                setPressed((p) => {
                  const next = new Set(p)
                  next.delete(k.code)
                  return next
                })
              }
              className={[
                "flex h-11 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all duration-75 select-none",
                k.wide ? "px-5" : "w-11",
                isDown
                  ? "translate-y-1 border-sky-500 bg-sky-500/15 text-sky-600 shadow-none dark:text-sky-300"
                  : "border-neutral-300 bg-white text-neutral-800 shadow-[0_4px_0_#cbd5e1] hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:shadow-[0_4px_0_#0f172a]",
              ].join(" ")}
            >
              {k.label}
            </button>
          )
        })}
      </div>
      <span className="font-mono text-[10px] text-neutral-500">{lastHit}</span>
    </div>
  )
}
