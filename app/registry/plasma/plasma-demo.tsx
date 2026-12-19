"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import { Plasma as Plasma } from "@/components/velocity/rb/plasma"
export default function PlasmaDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Plasma />
    </VelocityViewportCanvas>
  )
}
