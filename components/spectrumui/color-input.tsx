"use client"

import * as React from "react"

export interface ColorInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string
  defaultValue?: string
  onChange?: (hex: string) => void
  swatches?: string[]
  label?: string
}

const DEFAULT_SWATCHES = ["#38bdf8", "#8b5cf6", "#10b981", "#f59e0b", "#f43f5e", "#0f172a"]

/** Hex color input field paired with a live color swatch preview and quick-pick preset palette. */
export function ColorInput({
  value,
  defaultValue = "#38bdf8",
  onChange,
  swatches = DEFAULT_SWATCHES,
  label = "Accent Color",
  className,
  ...props
}: ColorInputProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const hex = value ?? internal
  const validHex = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#38bdf8"

  const commit = (next: string) => {
    if (!value) setInternal(next)
    onChange?.(next)
  }

  return (
    <div className={["w-full max-w-xs space-y-2", className].filter(Boolean).join(" ")} {...props}>
      {label ? <span className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">{label}</span> : null}
      <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950">
        <input
          type="color"
          aria-label="Color picker"
          value={validHex}
          onChange={(e) => commit(e.target.value)}
          className="size-6 cursor-pointer rounded border-0 bg-transparent p-0"
        />
        <input
          type="text"
          aria-label="Hex value"
          value={hex}
          onChange={(e) => commit(e.target.value)}
          className="w-full bg-transparent font-mono text-xs text-neutral-900 outline-none dark:text-neutral-100"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {swatches.map((sw) => (
          <button
            key={sw}
            type="button"
            aria-label={`Select ${sw}`}
            onClick={() => commit(sw)}
            className={`size-5 rounded-md border transition ${
              hex.toLowerCase() === sw.toLowerCase()
                ? "scale-110 border-neutral-900 dark:border-white"
                : "border-black/10 dark:border-white/10"
            }`}
            style={{ backgroundColor: sw }}
          />
        ))}
      </div>
    </div>
  )
}
