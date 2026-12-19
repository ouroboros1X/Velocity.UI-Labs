"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SlicedWaves from "@/components/velocity/rb/sliced-waves"
export default function SlicedWavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SlicedWaves />
    </VelocityViewportCanvas>
  )
}
