"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FlyingButton from "@/components/velocity/rb/flying-button"
export default function FlyingButtonDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FlyingButton />
    </VelocityViewportCanvas>
  )
}
