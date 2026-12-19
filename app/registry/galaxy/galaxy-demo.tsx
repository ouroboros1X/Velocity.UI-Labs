"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Galaxy from "@/components/velocity/rb/galaxy"
export default function GalaxyDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Galaxy />
    </VelocityViewportCanvas>
  )
}
