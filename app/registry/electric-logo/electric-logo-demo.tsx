"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ElectricLogo from "@/components/velocity/rb/electric-logo"
export default function ElectricLogoDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ElectricLogo />
    </VelocityViewportCanvas>
  )
}
