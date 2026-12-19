"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MicroSlats from "@/components/velocity/rb/micro-slats"
export default function MicroSlatsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MicroSlats />
    </VelocityViewportCanvas>
  )
}
