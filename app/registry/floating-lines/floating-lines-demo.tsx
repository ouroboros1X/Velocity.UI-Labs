"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FloatingLines from "@/components/velocity/rb/floating-lines"
export default function FloatingLinesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FloatingLines />
    </VelocityViewportCanvas>
  )
}
