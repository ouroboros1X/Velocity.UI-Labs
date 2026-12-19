"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Lanyard from "@/components/velocity/rb/lanyard"
export default function LanyardDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Lanyard />
    </VelocityViewportCanvas>
  )
}
