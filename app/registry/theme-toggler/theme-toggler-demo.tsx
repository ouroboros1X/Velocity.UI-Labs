"use client"

import * as React from "react"
import { ThemeToggler } from "@/components/spectrumui/theme-toggler"

export default function ThemeTogglerDemo() {
  const [theme, setTheme] = React.useState<"light" | "dark">("dark")

  return (
    <div className="flex flex-col items-center gap-2">
      <ThemeToggler theme={theme} onToggleTheme={setTheme} />
      <span className="text-xs text-neutral-500">Current mode: {theme}</span>
    </div>
  )
}
