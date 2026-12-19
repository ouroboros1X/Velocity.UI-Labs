"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import AcidSquares from "@/components/velocity/rb/acid-squares"
export default function AcidSquaresDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <AcidSquares />
    </VelocityViewportCanvas>
  )
}
