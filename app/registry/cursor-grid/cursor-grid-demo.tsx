"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import CursorGrid from "@/components/velocity/rb/cursor-grid"
export default function CursorGridDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <CursorGrid />
    </VelocityViewportCanvas>
  )
}
