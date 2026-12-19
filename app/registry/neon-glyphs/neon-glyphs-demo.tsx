"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import NeonGlyphs from "@/components/velocity/rb/neon-glyphs"
export default function NeonGlyphsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <NeonGlyphs />
    </VelocityViewportCanvas>
  )
}
