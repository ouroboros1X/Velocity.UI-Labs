"use client"

import * as React from "react"
import { CheckCircle2, RefreshCw } from "lucide-react"

export interface QRCodeProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
  size?: number
  color?: string
  bgColor?: string
  variant?: "square" | "dots" | "rounded"
  status?: "active" | "expired" | "loading" | "scanned"
  onRefresh?: () => void
  icon?: React.ReactNode
}

// ISO/IEC 18004 ECC-L tables for Versions 1..4 (byte capacity 17, 32, 53, 78)
const VERSIONS = [
  { version: 1, size: 21, total: 26, data: 19, ec: 7, align: [] as number[] },
  { version: 2, size: 25, total: 44, data: 34, ec: 10, align: [18] },
  { version: 3, size: 29, total: 70, data: 55, ec: 15, align: [22] },
  { version: 4, size: 33, total: 100, data: 80, ec: 20, align: [26] },
]

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
for (let i = 0, x = 1; i < 255; i++) {
  GF_EXP[i] = x
  GF_LOG[x] = i
  x <<= 1
  if (x & 0x100) x ^= 0x11d
}
for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255]

function gfMul(a: number, b: number) {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGenerator(ecCount: number) {
  let poly = [1]
  for (let i = 0; i < ecCount; i++) {
    const next = new Array(poly.length + 1).fill(0)
    const root = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], root)
    }
    poly = next
  }
  return poly
}

function rsRemainder(data: number[], ecCount: number) {
  const gen = rsGenerator(ecCount)
  const msg = [...data, ...new Array(ecCount).fill(0)]
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i]
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) msg[i + j] ^= gfMul(gen[j], coef)
    }
  }
  return msg.slice(data.length)
}

// Precomputed BCH(15,5) format bits for ECC-L (01) with masks 0..7 XORed with 0x5412
const FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976]

function buildQrMatrix(text: string): number[][] {
  const bytes = Array.from(new TextEncoder().encode(text)).slice(0, 78)
  const ver = VERSIONS.find((v) => bytes.length + 2 <= v.data) ?? VERSIONS[VERSIONS.length - 1]
  const bits: number[] = []
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1)
  }
  pushBits(0b0100, 4) // byte mode
  pushBits(bytes.length, 8)
  for (const b of bytes) pushBits(b, 8)
  const maxBits = ver.data * 8
  pushBits(0, Math.min(4, maxBits - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)
  const padBytes = [0xec, 0x11]
  for (let i = 0; bits.length < maxBits; i++) pushBits(padBytes[i % 2], 8)

  const dataWords: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let w = 0
    for (let b = 0; b < 8; b++) w = (w << 1) | bits[i + b]
    dataWords.push(w)
  }
  const codewords = [...dataWords, ...rsRemainder(dataWords, ver.ec)]
  const n = ver.size
  const grid = Array.from({ length: n }, () => new Array<number>(n).fill(-1))
  const reserved = Array.from({ length: n }, () => new Array<boolean>(n).fill(false))

  const placeFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr
        const c = c0 + dc
        if (r < 0 || r >= n || c < 0 || c >= n) continue
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dark = inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4))
        grid[r][c] = dark ? 1 : 0
        reserved[r][c] = true
      }
    }
  }
  placeFinder(0, 0)
  placeFinder(0, n - 7)
  placeFinder(n - 7, 0)

  for (const center of ver.align) {
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const r = center + dr
        const c = center + dc
        grid[r][c] = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0) ? 1 : 0
        reserved[r][c] = true
      }
    }
  }

  for (let i = 8; i < n - 8; i++) {
    grid[6][i] = i % 2 === 0 ? 1 : 0
    grid[i][6] = i % 2 === 0 ? 1 : 0
    reserved[6][i] = true
    reserved[i][6] = true
  }
  grid[4 * ver.version + 9][8] = 1
  reserved[4 * ver.version + 9][8] = true

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      reserved[8][i] = true
      reserved[i][8] = true
    }
  }
  for (let i = n - 8; i < n; i++) {
    reserved[8][i] = true
    reserved[i][8] = true
  }

  // Place data bits in zigzag
  let bitIdx = 0
  const stream = codewords.flatMap((w) => Array.from({ length: 8 }, (_, k) => (w >> (7 - k)) & 1))
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--
    const upward = ((n - 1 - col) / 2) % 2 === 0
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step
      for (const c of [col, col - 1]) {
        if (!reserved[r][c]) {
          const bit = bitIdx < stream.length ? stream[bitIdx++] : 0
          const mask = (r + c) % 2 === 0 ? 1 : 0 // mask 0
          grid[r][c] = bit ^ mask
        }
      }
    }
  }

  // Write format info for mask 0
  const fmt = FORMAT_L[0]
  const coords1: Array<[number, number]> = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ]
  const coords2: Array<[number, number]> = [
    [n - 1, 8], [n - 2, 8], [n - 3, 8], [n - 4, 8], [n - 5, 8], [n - 6, 8], [n - 7, 8],
    [8, n - 8], [8, n - 7], [8, n - 6], [8, n - 5], [8, n - 4], [8, n - 3], [8, n - 2], [8, n - 1],
  ]
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1
    grid[coords1[i][0]][coords1[i][1]] = bit
    grid[coords2[i][0]][coords2[i][1]] = bit
  }

  return grid
}

/** Pure-TypeScript scannable SVG QR code generator with square/dots/rounded modules and status overlays. */
export function QRCode({
  value,
  size = 176,
  color = "currentColor",
  bgColor = "transparent",
  variant = "square",
  status = "active",
  onRefresh,
  icon,
  className,
  style,
  ...props
}: QRCodeProps) {
  const matrix = React.useMemo(() => buildQrMatrix(value || "https://velocityui.dev"), [value])
  const modules = matrix.length
  const quiet = 2
  const view = modules + quiet * 2

  return (
    <div
      className={[
        "relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 text-neutral-950 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ width: size + 24, height: size + 24, ...style }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${view} ${view}`}
        role="img"
        aria-label={`QR code for ${value}`}
        style={{ backgroundColor: bgColor }}
      >
        {matrix.map((row, r) =>
          row.map((cell, c) => {
            if (cell !== 1) return null
            const x = c + quiet
            const y = r + quiet
            if (variant === "dots") {
              return <circle key={`${r}-${c}`} cx={x + 0.5} cy={y + 0.5} r={0.42} fill={color} />
            }
            if (variant === "rounded") {
              return <rect key={`${r}-${c}`} x={x + 0.06} y={y + 0.06} width={0.88} height={0.88} rx={0.28} fill={color} />
            }
            return <rect key={`${r}-${c}`} x={x} y={y} width={1} height={1} fill={color} />
          }),
        )}
      </svg>

      {icon && status === "active" ? (
        <div className="pointer-events-none absolute flex size-9 items-center justify-center rounded-lg border border-neutral-200 bg-white p-1 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          {icon}
        </div>
      ) : null}

      {status !== "active" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/88 p-3 text-center backdrop-blur-[2px] dark:bg-neutral-950/88">
          {status === "loading" ? (
            <>
              <RefreshCw className="size-5 animate-spin text-neutral-700 dark:text-neutral-200" />
              <span className="text-xs font-medium">Generating...</span>
            </>
          ) : status === "scanned" ? (
            <>
              <CheckCircle2 className="size-6 text-emerald-500" />
              <span className="text-xs font-medium">Scanned</span>
            </>
          ) : (
            <>
              <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">QR code expired</span>
              {onRefresh ? (
                <button
                  type="button"
                  onClick={onRefresh}
                  className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950"
                >
                  <RefreshCw className="size-3" /> Refresh
                </button>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  )
}
