"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GlassIcons from "@/components/velocity/rb/glass-icons"
export default function GlassIconsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GlassIcons />
    </VelocityViewportCanvas>
  )
}
