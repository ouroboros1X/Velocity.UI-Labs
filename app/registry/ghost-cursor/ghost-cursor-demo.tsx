"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GhostCursor from "@/components/velocity/rb/ghost-cursor"
export default function GhostCursorDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GhostCursor />
    </VelocityViewportCanvas>
  )
}
