"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GradientWaves from "@/components/velocity/rb/gradient-waves"
export default function GradientWavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GradientWaves />
    </VelocityViewportCanvas>
  )
}
