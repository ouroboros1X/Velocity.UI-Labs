"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MagicBento from "@/components/velocity/rb/magic-bento"
export default function MagicBentoDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <MagicBento />
    </VelocityViewportCanvas>
  )
}
