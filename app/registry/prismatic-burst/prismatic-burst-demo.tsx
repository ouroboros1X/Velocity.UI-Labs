"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PrismaticBurst from "@/components/velocity/rb/prismatic-burst"
export default function PrismaticBurstDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PrismaticBurst />
    </VelocityViewportCanvas>
  )
}
