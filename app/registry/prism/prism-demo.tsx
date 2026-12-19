"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Prism from "@/components/velocity/rb/prism"
export default function PrismDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Prism />
    </VelocityViewportCanvas>
  )
}
