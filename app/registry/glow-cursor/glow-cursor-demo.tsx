"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GlowCursor from "@/components/velocity/rb/glow-cursor"
export default function GlowCursorDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GlowCursor />
    </VelocityViewportCanvas>
  )
}
