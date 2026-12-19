"use client"

import { Sparkles } from "lucide-react"
import { MagneticButton } from "@/components/spectrumui/magnetic-button"

export default function MagneticButtonDemo() {
  return (
    <div className="flex min-h-40 items-center justify-center p-6">
      <MagneticButton>
        <Sparkles className="size-3.5" />
        <span>Explore Velocity</span>
      </MagneticButton>
    </div>
  )
}
