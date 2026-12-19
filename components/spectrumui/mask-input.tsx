"use client"

import * as React from "react"

export interface MaskInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  mask?: string
  value?: string
  defaultValue?: string
  onChange?: (masked: string, raw: string) => void
  label?: string
}

function applyMask(rawInput: string, mask: string): { masked: string; raw: string } {
  const clean = rawInput.replace(/[^a-zA-Z0-9]/g, "")
  let out = ""
  let raw = ""
  let ci = 0
  for (let i = 0; i < mask.length && ci < clean.length; i++) {
    const m = mask[i]
    if (m === "0") {
      while (ci < clean.length && !/\d/.test(clean[ci])) ci++
      if (ci < clean.length) {
        out += clean[ci]
        raw += clean[ci]
        ci++
      }
    } else if (m === "A") {
      while (ci < clean.length && !/[a-zA-Z]/.test(clean[ci])) ci++
      if (ci < clean.length) {
        const up = clean[ci].toUpperCase()
        out += up
        raw += up
        ci++
      }
    } else {
      out += m
    }
  }
  return { masked: out, raw }
}

/** Pattern-masked input automatically formatting digits (`0`) and letters (`A`) into card, date, or license templates. */
export function MaskInput({
  mask = "0000 0000 0000 0000",
  value,
  defaultValue = "4242 4242",
  onChange,
  label = "Pattern Mask",
  className,
  ...props
}: MaskInputProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const val = value ?? internal

  return (
    <label className={["block w-full max-w-sm space-y-1.5", className].filter(Boolean).join(" ")}>
      {label ? (
        <span className="flex items-center justify-between text-xs font-medium text-neutral-700 dark:text-neutral-300">
          <span>{label}</span>
          <span className="font-mono text-[10px] text-neutral-400">{mask}</span>
        </span>
      ) : null}
      <input
        type="text"
        value={val}
        placeholder={mask}
        onChange={(e) => {
          const { masked, raw } = applyMask(e.target.value, mask)
          if (!value) setInternal(masked)
          onChange?.(masked, raw)
        }}
        className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 font-mono text-xs text-neutral-900 outline-none focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-600"
        {...props}
      />
    </label>
  )
}
