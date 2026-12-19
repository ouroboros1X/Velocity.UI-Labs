"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GooeyNav from "@/components/velocity/rb/gooey-nav"
export default function GooeyNavDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GooeyNav />
    </VelocityViewportCanvas>
  )
}
