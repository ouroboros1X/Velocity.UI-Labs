"use client"

import { GlitchText } from "@/components/spectrumui/glitch-text"

export default function GlitchTextDemo() {
  return <div className="flex min-h-72 items-center justify-center px-8 py-10 text-neutral-950 dark:text-white"><GlitchText text="Signal in motion" fontSize="clamp(2.5rem, 8vw, 5rem)" /></div>
}
