"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PixelTrail from "@/components/velocity/rb/pixel-trail"
export default function PixelTrailDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PixelTrail />
    </VelocityViewportCanvas>
  )
}
