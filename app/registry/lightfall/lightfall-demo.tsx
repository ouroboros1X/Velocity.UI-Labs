"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Lightfall from "@/components/velocity/rb/lightfall"
export default function LightfallDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Lightfall />
    </VelocityViewportCanvas>
  )
}
