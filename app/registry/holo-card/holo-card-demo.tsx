"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import HoloCard from "@/components/velocity/rb/holo-card"
export default function HoloCardDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <HoloCard />
    </VelocityViewportCanvas>
  )
}
