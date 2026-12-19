"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SplashCursor from "@/components/velocity/rb/splash-cursor"
export default function SplashCursorDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SplashCursor />
    </VelocityViewportCanvas>
  )
}
