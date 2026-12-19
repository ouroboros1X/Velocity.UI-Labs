"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Balatro from "@/components/velocity/rb/balatro"
export default function BalatroDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Balatro />
    </VelocityViewportCanvas>
  )
}
