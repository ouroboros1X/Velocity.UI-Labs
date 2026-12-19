"use client"

import * as React from "react"

export type TextEffectsVariant = "aurora" | "hyper" | "rotate" | "sparkles" | "circular" | "shadow"

export interface TextEffectsProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string
  words?: string[]
  variant?: TextEffectsVariant
  colors?: readonly [string, string, string]
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$"

/** Expressive typographic effect primitive combining flowing aurora gradients, scramble-on-hover hyper text, word rotation, sparkle accents, circular ring text and halftone line shadow. */
export function TextEffects({
  text,
  words = ["Fast", "Composable", "Accessible", "Open Source"],
  variant = "aurora",
  colors = ["#38bdf8", "#a855f7", "#34d399"],
  className,
  ...props
}: TextEffectsProps) {
  const [wordIdx, setWordIdx] = React.useState(0)
  const [hyper, setHyper] = React.useState(text)

  React.useEffect(() => {
    setHyper(text)
  }, [text])

  React.useEffect(() => {
    if (variant !== "rotate" || words.length < 2) return
    const timer = window.setInterval(() => setWordIdx((i) => (i + 1) % words.length), 1900)
    return () => window.clearInterval(timer)
  }, [variant, words.length])

  const triggerHyper = () => {
    if (variant !== "hyper") return
    let step = 0
    const timer = window.setInterval(() => {
      step += 0.4
      setHyper(
        text
          .split("")
          .map((ch, idx) => (ch === " " || idx < step ? ch : CHARS[(idx + Math.floor(step * 7)) % CHARS.length]))
          .join("")
      )
      if (step >= text.length) {
        window.clearInterval(timer)
        setHyper(text)
      }
    }, 32)
  }

  if (variant === "circular") {
    const chars = `${text} • `.split("")
    return (
      <div
        className={["relative inline-flex size-36 items-center justify-center select-none", className]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <div className="vui-spin-slow relative size-full">
          {chars.map((c, idx) => (
            <span
              key={idx}
              className="absolute left-1/2 top-0 -translate-x-1/2 font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-800 dark:text-neutral-200"
              style={{
                transformOrigin: "0 72px",
                transform: `rotate(${(idx / chars.length) * 360}deg)`,
              }}
            >
              {c}
            </span>
          ))}
        </div>
        <style>{`@keyframes vui-circular-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .vui-spin-slow { animation: vui-circular-spin 12s linear infinite; }`}</style>
      </div>
    )
  }

  return (
    <div
      onMouseEnter={triggerHyper}
      className={["inline-flex flex-wrap items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {variant === "rotate" ? (
        <>
          <span className="text-neutral-900 dark:text-neutral-100">{text}</span>
          <span
            key={words[wordIdx]}
            className="inline-block rounded-lg bg-sky-500/15 px-2.5 py-0.5 text-sky-600 dark:text-sky-300"
          >
            {words[wordIdx]}
          </span>
        </>
      ) : variant === "hyper" ? (
        <span className="cursor-pointer font-mono text-neutral-900 dark:text-neutral-100" title="Hover to scramble">
          {hyper}
        </span>
      ) : variant === "shadow" ? (
        <span
          className="relative inline-block text-neutral-900 dark:text-neutral-100"
          style={{ textShadow: `4px 4px 0 ${colors[0]}55, 7px 7px 0 ${colors[1]}33` }}
        >
          {text}
        </span>
      ) : (
        <span className="relative inline-flex items-center gap-1.5">
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(120deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[0]})`,
              backgroundSize: "220% 100%",
              animation: "vui-aurora-shift 5s linear infinite",
            }}
          >
            {text}
          </span>
          {variant === "sparkles" ? <span className="text-lg text-amber-400 animate-pulse">✦</span> : null}
          <style>{`@keyframes vui-aurora-shift { 0% { background-position: 0% 50%; } 100% { background-position: 220% 50%; } }`}</style>
        </span>
      )}
    </div>
  )
}
