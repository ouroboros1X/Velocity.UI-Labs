"use client"

import * as React from "react"

export interface DotMatrixClockProps extends React.HTMLAttributes<HTMLDivElement> {
  use24Hour?: boolean
  dotColor?: string
  showSeconds?: boolean
}

const SEGMENTS: Record<string, string[]> = {
  "0": ["111", "101", "101", "101", "111"],
  "1": ["010", "110", "010", "010", "111"],
  "2": ["111", "001", "111", "100", "111"],
  "3": ["111", "001", "111", "001", "111"],
  "4": ["101", "101", "111", "001", "001"],
  "5": ["111", "100", "111", "001", "111"],
  "6": ["111", "100", "111", "101", "111"],
  "7": ["111", "001", "001", "010", "010"],
  "8": ["111", "101", "111", "101", "111"],
  "9": ["111", "101", "111", "001", "111"],
  ":": ["0", "1", "0", "1", "0"],
}

/** Live LED dot-matrix digital clock with pulsed colons and 12h/24h format switching. */
export function DotMatrixClock({
  use24Hour: initial24h = true,
  dotColor = "#38bdf8",
  showSeconds = true,
  className,
  ...props
}: DotMatrixClockProps) {
  const [is24h, setIs24h] = React.useState(initial24h)
  const [now, setNow] = React.useState(() => new Date())

  React.useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const rawHours = now.getHours()
  const hours = is24h ? rawHours : rawHours % 12 || 12
  const pad = (n: number) => String(n).padStart(2, "0")
  const text = showSeconds
    ? `${pad(hours)}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
    : `${pad(hours)}:${pad(now.getMinutes())}`

  return (
    <div
      className={[
        "inline-flex flex-col items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-950 p-5 text-white shadow-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2.5" aria-label={`Current time ${text}`}>
        {text.split("").map((ch, cIdx) => {
          const glyph = SEGMENTS[ch] ?? SEGMENTS["0"]
          const cols = glyph[0].length
          const isColon = ch === ":"
          const blink = isColon && now.getSeconds() % 2 === 1
          return (
            <div
              key={`${cIdx}-${ch}`}
              className="grid gap-1"
              style={{ gridTemplateColumns: `repeat(${cols}, 5px)` }}
            >
              {glyph.flatMap((row, rIdx) =>
                row.split("").map((bit, bIdx) => {
                  const lit = bit === "1" && !blink
                  return (
                    <span
                      key={`${rIdx}-${bIdx}`}
                      className="size-1.5 rounded-full transition-opacity duration-150"
                      style={{
                        backgroundColor: lit ? dotColor : "rgba(148,163,184,0.16)",
                        boxShadow: lit ? `0 0 6px ${dotColor}` : "none",
                      }}
                    />
                  )
                })
              )}
            </div>
          )
        })}
      </div>

      <div className="flex w-full items-center justify-between text-[10px] font-mono text-neutral-400">
        <span>{is24h ? "24H MATRIX" : rawHours >= 12 ? "PM MATRIX" : "AM MATRIX"}</span>
        <button
          type="button"
          onClick={() => setIs24h((v) => !v)}
          className="rounded border border-neutral-700 px-2 py-0.5 text-neutral-200 hover:bg-neutral-800"
        >
          Toggle {is24h ? "12h" : "24h"}
        </button>
      </div>
    </div>
  )
}
