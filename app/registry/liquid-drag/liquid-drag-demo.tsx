"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LiquidDrag from "@/components/velocity/rb/liquid-drag"
export default function LiquidDragDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LiquidDrag />
    </VelocityViewportCanvas>
  )
}
