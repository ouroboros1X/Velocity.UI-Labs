"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import { DarkVeil as DarkVeil } from "@/components/velocity/rb/dark-veil"
export default function DarkVeilDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <DarkVeil />
    </VelocityViewportCanvas>
  )
}
