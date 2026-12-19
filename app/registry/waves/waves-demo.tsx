"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Waves from "@/components/velocity/rb/waves"
export default function WavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Waves />
    </VelocityViewportCanvas>
  )
}
