"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Antigravity from "@/components/velocity/rb/antigravity"
export default function AntigravityDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Antigravity />
    </VelocityViewportCanvas>
  )
}
