"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import RefineFrame from "@/components/velocity/rb/refine-frame"
export default function RefineFrameDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <RefineFrame />
    </VelocityViewportCanvas>
  )
}
