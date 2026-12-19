"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GradientBlinds from "@/components/velocity/rb/gradient-blinds"
export default function GradientBlindsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GradientBlinds />
    </VelocityViewportCanvas>
  )
}
