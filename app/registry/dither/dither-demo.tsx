"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Dither from "@/components/velocity/rb/dither"
export default function DitherDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Dither />
    </VelocityViewportCanvas>
  )
}
