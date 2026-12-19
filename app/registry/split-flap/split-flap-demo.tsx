"use client"

import { SplitFlap } from "@/components/spectrumui/split-flap"

export default function SplitFlapDemo() {
  return (
    <div className="flex justify-center">
      <SplitFlap messages={["VELOCITY UI", "BOARDING NOW", "230+ PIECES"]} />
    </div>
  )
}
