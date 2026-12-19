"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SpecularButton from "@/components/velocity/rb/specular-button"
export default function SpecularButtonDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SpecularButton />
    </VelocityViewportCanvas>
  )
}
