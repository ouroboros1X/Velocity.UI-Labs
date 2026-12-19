"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LiquidChrome from "@/components/velocity/rb/liquid-chrome"
export default function LiquidChromeDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LiquidChrome />
    </VelocityViewportCanvas>
  )
}
