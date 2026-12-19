"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"

export interface ThemeTogglerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  theme?: "light" | "dark"
  onToggleTheme?: (next: "light" | "dark") => void
  applyToDocument?: boolean
}

/** Animated sun/moon theme toggle pill with smooth icon rotation and optional document dark-class synchronization. */
export function ThemeToggler({
  theme,
  onToggleTheme,
  applyToDocument = false,
  className,
  ...props
}: ThemeTogglerProps) {
  const [internal, setInternal] = React.useState<"light" | "dark">("dark")
  const current = theme ?? internal
  const isDark = current === "dark"

  const handleToggle = () => {
    const next = isDark ? "light" : "dark"
    if (!theme) setInternal(next)
    if (applyToDocument && typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next === "dark")
    }
    onToggleTheme?.(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle color theme"
      onClick={handleToggle}
      className={[
        "relative inline-flex h-9 w-16 items-center rounded-full border p-1 transition-colors duration-300",
        isDark
          ? "border-neutral-700 bg-neutral-900 text-sky-300"
          : "border-neutral-300 bg-amber-50 text-amber-500",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <span
        className={`flex size-7 items-center justify-center rounded-full shadow-sm transition-transform duration-300 ${
          isDark ? "translate-x-7 bg-neutral-800" : "translate-x-0 bg-white"
        }`}
      >
        {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
      </span>
    </button>
  )
}
