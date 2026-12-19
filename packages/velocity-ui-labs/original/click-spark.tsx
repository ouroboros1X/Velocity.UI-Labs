import * as React from "react"

export interface ClickSparkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  sparkCount?: number
  sparkColor?: string
}

type Spark = { id: number; angle: number; distance: number }

/** A button that emits a brief radial spark burst on activation. */
export function ClickSpark({ children, sparkCount = 8, sparkColor = "currentColor", className, onClick, ...props }: ClickSparkProps) {
  const [sparks, setSparks] = React.useState<Spark[]>([])
  const nextId = React.useRef(0)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2
    const count = Math.max(1, Math.min(24, sparkCount))
    const burst = Array.from({ length: count }, (_, index) => ({
      id: nextId.current++,
      angle: index * (360 / count) + Math.random() * 12,
      distance: 18 + Math.random() * 18,
    }))
    event.currentTarget.style.setProperty("--click-spark-x", `${x}px`)
    event.currentTarget.style.setProperty("--click-spark-y", `${y}px`)
    setSparks(burst)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setSparks([]), 650)
    onClick?.(event)
  }

  return <button {...props} onClick={handleClick} className={`relative isolate overflow-visible ${className ?? ""}`}>
    {children}
    <span aria-hidden="true" style={{ color: sparkColor, position: "absolute", inset: 0, pointerEvents: "none" }}>
      {sparks.map(spark => <i key={spark.id} className="vui-click-spark" style={{ "--spark-angle": `${spark.angle}deg`, "--spark-distance": `${spark.distance}px`, left: "var(--click-spark-x, 50%)", top: "var(--click-spark-y, 50%)" } as React.CSSProperties} />)}
    </span>
    <style>{`.vui-click-spark{position:absolute;width:2px;height:8px;border-radius:2px;background:currentColor;transform:translate(-50%,-50%) rotate(var(--spark-angle));animation:vui-spark-out .55s ease-out forwards}@keyframes vui-spark-out{to{opacity:0;transform:translate(-50%,-50%) rotate(var(--spark-angle)) translateY(calc(var(--spark-distance) * -1))}}@media(prefers-reduced-motion:reduce){.vui-click-spark{animation-duration:.01ms}}`}</style>
  </button>
}
