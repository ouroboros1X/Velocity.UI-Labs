"use client"

import * as React from "react"

export interface FloatingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  target: HTMLElement | null
  parent: HTMLElement | null
  transitionDuration?: number
}

/** Animated sliding highlight indicator that tracks an active target element inside an arbitrary container. */
export function FloatingIndicator({
  target,
  parent,
  transitionDuration = 200,
  className,
  style,
  ...props
}: FloatingIndicatorProps) {
  const [box, setBox] = React.useState<{ left: number; top: number; width: number; height: number } | null>(null)
  const [ready, setReady] = React.useState(false)

  const update = React.useCallback(() => {
    if (!target || !parent) {
      setBox(null)
      return
    }
    const pr = parent.getBoundingClientRect()
    const tr = target.getBoundingClientRect()
    setBox({
      left: tr.left - pr.left + parent.scrollLeft,
      top: tr.top - pr.top + parent.scrollTop,
      width: tr.width,
      height: tr.height,
    })
    requestAnimationFrame(() => setReady(true))
  }, [target, parent])

  React.useEffect(() => {
    update()
    if (!target || !parent) return
    const ro = new ResizeObserver(update)
    ro.observe(parent)
    ro.observe(target)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [update, target, parent])

  if (!box) return null

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none absolute rounded-lg bg-neutral-900 shadow-xs dark:bg-white",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        transform: `translate3d(${box.left}px, ${box.top}px, 0)`,
        width: box.width,
        height: box.height,
        left: 0,
        top: 0,
        transition: ready ? `transform ${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1), width ${transitionDuration}ms ease, height ${transitionDuration}ms ease` : "none",
        ...style,
      }}
      {...props}
    />
  )
}
