"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Hyperspeed from "@/components/velocity/rb/hyperspeed"
export default function HyperspeedDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Hyperspeed />
    </VelocityViewportCanvas>
  )
}
