"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Shuffle from "@/components/velocity/rb/shuffle"
export default function ShuffleDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <Shuffle text="VELOCITY UI" />
    </VelocityViewportCanvas>
  )
}
