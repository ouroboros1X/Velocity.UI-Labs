"use client"

import { RibbonType } from "@/components/spectrumui/ribbon-type"

export default function RibbonTypeDemo() {
  return <div className="flex min-h-64 items-center px-6 py-10">
    <RibbonType text="Make space for ideas" ribbons={2} path="wave" band paused={false} />
  </div>
}
