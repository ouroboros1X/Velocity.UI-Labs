"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LightPillar from "@/components/velocity/rb/light-pillar"
export default function LightPillarDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LightPillar />
    </VelocityViewportCanvas>
  )
}
