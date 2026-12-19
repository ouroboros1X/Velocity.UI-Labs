"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Crosshair from "@/components/velocity/rb/crosshair"
export default function CrosshairDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <Crosshair />
    </VelocityViewportCanvas>
  )
}
