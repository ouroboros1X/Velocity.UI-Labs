"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import DotField from "@/components/velocity/rb/dot-field"
export default function DotFieldDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <DotField />
    </VelocityViewportCanvas>
  )
}
