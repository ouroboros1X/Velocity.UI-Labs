"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SloshGauge from "@/components/velocity/rb/slosh-gauge"
export default function SloshGaugeDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SloshGauge />
    </VelocityViewportCanvas>
  )
}
