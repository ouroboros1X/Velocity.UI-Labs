"use client"

import * as React from "react"

export interface EvervaultCardProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  radius?: number
  accentColor?: string
}

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*"

function makeCipherBlock(length = 960, seed = 1) {
  let out = ""
  let s = seed
  for (let i = 0; i < length; i++) {
    s = (s * 16807) % 2147483647
    out += CHARSET[s % CHARSET.length]
  }
  return out
}

/** Interactive cipher-matrix spotlight card that reveals shifting encrypted characters under the pointer. */
export function EvervaultCard({
  text = "Encrypted",
  radius = 180,
  accentColor = "linear-gradient(135deg, #22c55e, #3b82f6)",
  className,
  ...props
}: EvervaultCardProps) {
  const [pos, setPos] = React.useState({ x: 50, y: 50, active: false })
  const [cipher, setCipher] = React.useState(() => makeCipherBlock(960, 7))

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = Math.round(((e.clientX - r.left) / Math.max(1, r.width)) * 100)
    const y = Math.round(((e.clientY - r.top) / Math.max(1, r.height)) * 100)
    setPos({ x, y, active: true })
    setCipher(makeCipherBlock(960, x * 31 + y * 17 + 1))
  }

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={[
        "group relative flex h-64 w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: accentColor,
          WebkitMaskImage: `radial-gradient(${radius}px circle at ${pos.x}% ${pos.y}%, black, transparent 75%)`,
          maskImage: `radial-gradient(${radius}px circle at ${pos.x}% ${pos.y}%, black, transparent 75%)`,
        }}
      />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 break-all p-3 font-mono text-[10px] leading-tight text-neutral-900/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-white/25"
        style={{
          WebkitMaskImage: `radial-gradient(${radius}px circle at ${pos.x}% ${pos.y}%, black, transparent 75%)`,
          maskImage: `radial-gradient(${radius}px circle at ${pos.x}% ${pos.y}%, black, transparent 75%)`,
        }}
      >
        {cipher}
      </p>

      <div className="relative z-10 flex size-32 items-center justify-center rounded-full bg-white/85 px-4 text-center shadow-sm backdrop-blur-md dark:bg-neutral-900/85">
        <span className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white">{text}</span>
      </div>
    </div>
  )
}
