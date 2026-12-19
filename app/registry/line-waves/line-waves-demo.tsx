"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LineWaves from "@/components/velocity/rb/line-waves"
export default function LineWavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LineWaves />
    </VelocityViewportCanvas>
  )
}
