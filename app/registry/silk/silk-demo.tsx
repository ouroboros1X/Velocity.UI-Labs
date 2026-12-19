"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Silk from "@/components/velocity/rb/silk"
export default function SilkDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Silk />
    </VelocityViewportCanvas>
  )
}
