"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SplitFlapText from "@/components/velocity/rb/split-flap-text"
export default function SplitFlapTextDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SplitFlapText />
    </VelocityViewportCanvas>
  )
}
