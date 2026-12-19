"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MagicRings from "@/components/velocity/rb/magic-rings"
export default function MagicRingsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MagicRings />
    </VelocityViewportCanvas>
  )
}
