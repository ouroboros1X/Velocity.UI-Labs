"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PixelBlast from "@/components/velocity/rb/pixel-blast"
export default function PixelBlastDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PixelBlast />
    </VelocityViewportCanvas>
  )
}
