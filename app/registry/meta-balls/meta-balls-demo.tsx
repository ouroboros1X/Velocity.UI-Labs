"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MetaBalls from "@/components/velocity/rb/meta-balls"
export default function MetaBallsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MetaBalls />
    </VelocityViewportCanvas>
  )
}
