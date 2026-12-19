"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Noise from "@/components/velocity/rb/noise"
export default function NoiseDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <Noise />
    </VelocityViewportCanvas>
  )
}
