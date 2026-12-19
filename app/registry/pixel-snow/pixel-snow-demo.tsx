"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PixelSnow from "@/components/velocity/rb/pixel-snow"
export default function PixelSnowDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PixelSnow />
    </VelocityViewportCanvas>
  )
}
