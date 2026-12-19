"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FlyingPosters from "@/components/velocity/rb/flying-posters"
export default function FlyingPostersDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FlyingPosters />
    </VelocityViewportCanvas>
  )
}
