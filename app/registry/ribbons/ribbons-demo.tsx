"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Ribbons from "@/components/velocity/rb/ribbons"
export default function RibbonsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Ribbons />
    </VelocityViewportCanvas>
  )
}
