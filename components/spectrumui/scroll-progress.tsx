"use client"

import * as React from "react"

export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  targetRef?: React.RefObject<HTMLElement | null>
  variant?: "bar" | "ring"
  showPercent?: boolean
  color?: string
}

/** Smooth scroll-linked progress bar or ring tracking either window scroll or a scrollable container ref. */
export function ScrollProgress({
  targetRef,
  variant = "bar",
  showPercent = false,
  color,
  className,
  style,
  ...props
}: ScrollProgressProps) {
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    const compute = () => {
      const el = targetRef?.current
      if (el) {
        const max = Math.max(1, el.scrollHeight - el.clientHeight)
        setProgress(Math.max(0, Math.min(1, el.scrollTop / max)))
      } else {
        const doc = document.documentElement
        const max = Math.max(1, doc.scrollHeight - window.innerHeight)
        setProgress(Math.max(0, Math.min(1, window.scrollY / max)))
      }
    }
    compute()
    const target = targetRef?.current ?? window
    target.addEventListener("scroll", compute, { passive: true })
    window.addEventListener("resize", compute)
    return () => {
      target.removeEventListener("scroll", compute)
      window.removeEventListener("resize", compute)
    }
  }, [targetRef])

  const pct = Math.round(progress * 100)

  if (variant === "ring") {
    const r = 18
    const c = 2 * Math.PI * r
    return (
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Reading progress"
        className={["inline-flex items-center gap-2", className].filter(Boolean).join(" ")}
        style={style}
        {...props}
      >
        <svg width={44} height={44} viewBox="0 0 44 44" className="-rotate-90">
          <circle cx={22} cy={22} r={r} fill="none" stroke="currentColor" strokeOpacity={0.14} strokeWidth={3.5} />
          <circle
            cx={22}
            cy={22}
            r={r}
            fill="none"
            stroke={color ?? "currentColor"}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - progress)}
          />
        </svg>
        {showPercent ? <span className="font-mono text-xs font-medium tabular-nums">{pct}%</span> : null}
      </div>
    )
  }

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label="Scroll progress"
      className={["flex w-full items-center gap-2", className].filter(Boolean).join(" ")}
      style={style}
      {...props}
    >
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
        <div
          className="h-full origin-left rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 transition-transform duration-75"
          style={{
            transform: `scaleX(${progress})`,
            ...(color ? { background: color } : {}),
          }}
        />
      </div>
      {showPercent ? <span className="shrink-0 font-mono text-[11px] tabular-nums text-neutral-500">{pct}%</span> : null}
    </div>
  )
}
