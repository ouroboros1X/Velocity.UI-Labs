"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Heatwave from "@/components/velocity/rb/heatwave"
export default function HeatwaveDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Heatwave />
    </VelocityViewportCanvas>
  )
}
