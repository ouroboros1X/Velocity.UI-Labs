"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import CRTWarp from "@/components/velocity/rb/crtwarp"
export default function CRTWarpDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <CRTWarp />
    </VelocityViewportCanvas>
  )
}
