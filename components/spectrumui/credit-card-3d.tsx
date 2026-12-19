"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"

export interface CreditCard3DProps extends React.HTMLAttributes<HTMLDivElement> {
  holder?: string
  cardNumber?: string
  expiry?: string
  cvc?: string
  network?: "VISA" | "MC"
  accentGradient?: string
}

/** Interactive 3D-tilting holographic payment card with flip-to-back CVV reveal and dynamic specular glare. */
export function CreditCard3D({
  holder = "ARIA KAPOOR",
  cardNumber = "4242  ••••  ••••  8842",
  expiry = "09/29",
  cvc = "842",
  network = "VISA",
  accentGradient = "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c4a6e 100%)",
  className,
  ...props
}: CreditCard3DProps) {
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [flipped, setFlipped] = React.useState(false)

  return (
    <div className={["mx-auto w-full max-w-sm space-y-3", className].filter(Boolean).join(" ")} {...props}>
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          const nx = (e.clientX - r.left) / Math.max(1, r.width)
          const ny = (e.clientY - r.top) / Math.max(1, r.height)
          setTilt({ rx: (0.5 - ny) * 16, ry: (nx - 0.5) * 16, gx: nx * 100, gy: ny * 100 })
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            setFlipped((f) => !f)
          }
        }}
        className="relative h-52 w-full cursor-pointer select-none overflow-hidden rounded-2xl border border-white/15 p-6 text-white shadow-2xl transition-transform duration-200"
        style={{
          background: accentGradient,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(220px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 72%)`,
          }}
        />

        {!flipped ? (
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="h-7 w-10 rounded-md border border-amber-300/40 bg-gradient-to-br from-amber-200/80 to-amber-500/50" />
              <span className="font-mono text-sm font-black tracking-widest text-sky-200">{network}</span>
            </div>
            <p className="font-mono text-lg font-semibold tracking-widest">{cardNumber}</p>
            <div className="flex items-end justify-between text-[11px] uppercase tracking-wider text-neutral-300">
              <div>
                <span className="block text-[9px] text-neutral-400">Cardholder</span>
                <span className="font-semibold text-white">{holder}</span>
              </div>
              <div className="text-right">
                <span className="block text-[9px] text-neutral-400">Expires</span>
                <span className="font-mono font-semibold text-white">{expiry}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="-mx-6 mt-2 h-9 bg-neutral-950/90" />
            <div className="flex items-center justify-end gap-3 rounded-md bg-white/90 px-3 py-2 text-neutral-900">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500">CVV</span>
              <span className="font-mono text-sm font-bold">{cvc}</span>
            </div>
            <p className="text-center text-[10px] text-neutral-300">Click card to flip back</p>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-[11px] font-medium text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
        >
          <RotateCw className="size-3" />
          {flipped ? "Show Front" : "Flip to CVV"}
        </button>
      </div>
    </div>
  )
}
