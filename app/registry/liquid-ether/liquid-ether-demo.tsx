"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LiquidEther from "@/components/velocity/rb/liquid-ether"
export default function LiquidEtherDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LiquidEther />
    </VelocityViewportCanvas>
  )
}
