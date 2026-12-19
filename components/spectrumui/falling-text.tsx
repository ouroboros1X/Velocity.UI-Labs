"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

export interface FallingTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  trigger?: "click" | "auto"
}

/** Interactive gravity-drop word chips that tumble down on click or trigger and reset smoothly on demand. */
export function FallingText({
  text = "React TypeScript Accessible Composable Registry MCP Dark Mode",
  trigger = "click",
  className,
  ...props
}: FallingTextProps) {
  const words = React.useMemo(() => text.split(" ").filter(Boolean), [text])
  const [dropped, setDropped] = React.useState(trigger === "auto")

  return (
    <div
      className={[
        "relative flex h-56 w-full max-w-lg flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-neutral-500">
          {dropped ? "Click reset to lift tokens" : "Click anywhere inside to drop"}
        </span>
        <button
          type="button"
          onClick={() => setDropped((d) => !d)}
          className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
        >
          <RotateCcw className="size-3" />
          {dropped ? "Reset" : "Drop"}
        </button>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setDropped(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setDropped((d) => !d)
        }}
        className="flex flex-wrap items-center justify-center gap-2 py-6 cursor-pointer"
      >
        {words.map((word, idx) => {
          const rot = ((idx % 5) - 2) * 11
          const dy = 74 + (idx % 3) * 12
          return (
            <span
              key={`${word}-${idx}`}
              className="inline-block rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-800 shadow-xs transition-all duration-700 ease-in dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
              style={{
                transitionDelay: `${idx * 35}ms`,
                transform: dropped ? `translateY(${dy}px) rotate(${rot}deg)` : "translateY(0px) rotate(0deg)",
              }}
            >
              {word}
            </span>
          )
        })}
      </div>
    </div>
  )
}
