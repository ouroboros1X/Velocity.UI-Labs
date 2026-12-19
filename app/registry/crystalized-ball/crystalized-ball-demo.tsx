"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import CrystalizedBall from "@/components/velocity/rb/crystalized-ball"
export default function CrystalizedBallDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <CrystalizedBall />
    </VelocityViewportCanvas>
  )
}
