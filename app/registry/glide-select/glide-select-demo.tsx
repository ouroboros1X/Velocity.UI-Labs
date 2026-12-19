"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GlideSelect from "@/components/velocity/rb/glide-select"
export default function GlideSelectDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GlideSelect />
    </VelocityViewportCanvas>
  )
}
