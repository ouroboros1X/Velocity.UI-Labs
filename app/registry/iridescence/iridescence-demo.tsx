"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Iridescence from "@/components/velocity/rb/iridescence"
export default function IridescenceDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Iridescence />
    </VelocityViewportCanvas>
  )
}
