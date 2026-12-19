"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ASCIIText from "@/components/velocity/rb/asciitext"
export default function ASCIITextDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ASCIIText />
    </VelocityViewportCanvas>
  )
}
