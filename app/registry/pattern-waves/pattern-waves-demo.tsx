"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PatternWaves from "@/components/velocity/rb/pattern-waves"
export default function PatternWavesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PatternWaves />
    </VelocityViewportCanvas>
  )
}
