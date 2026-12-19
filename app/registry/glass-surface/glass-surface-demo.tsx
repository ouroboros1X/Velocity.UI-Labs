"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GlassSurface from "@/components/velocity/rb/glass-surface"
export default function GlassSurfaceDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GlassSurface />
    </VelocityViewportCanvas>
  )
}
