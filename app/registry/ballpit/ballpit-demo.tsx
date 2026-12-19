"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Ballpit from "@/components/velocity/rb/ballpit"
export default function BallpitDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Ballpit />
    </VelocityViewportCanvas>
  )
}
