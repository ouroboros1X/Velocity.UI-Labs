"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import NeonLogo from "@/components/velocity/rb/neon-logo"
export default function NeonLogoDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <NeonLogo />
    </VelocityViewportCanvas>
  )
}
