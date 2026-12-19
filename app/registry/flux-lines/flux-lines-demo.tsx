"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FluxLines from "@/components/velocity/rb/flux-lines"
export default function FluxLinesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FluxLines />
    </VelocityViewportCanvas>
  )
}
