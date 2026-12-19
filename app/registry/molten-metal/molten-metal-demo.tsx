"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MoltenMetal from "@/components/velocity/rb/molten-metal"
export default function MoltenMetalDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MoltenMetal />
    </VelocityViewportCanvas>
  )
}
