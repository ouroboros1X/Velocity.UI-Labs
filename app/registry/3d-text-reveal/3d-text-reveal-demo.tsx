"use client"

import { ThreeDTextReveal } from "@/components/spectrumui/3d-text-reveal"

export default function ThreeDTextRevealDemo() {
  return <div className="-mx-4 min-h-[22rem] overflow-hidden text-neutral-950 dark:text-white">
    <ThreeDTextReveal items={["Explore", "The", "Future", "Of", "Design"]} scrollDistance="140vh" fontSize="clamp(2.5rem, 8vw, 5rem)" />
  </div>
}
