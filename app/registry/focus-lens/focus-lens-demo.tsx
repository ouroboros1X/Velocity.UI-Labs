"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FocusLens from "@/components/velocity/rb/focus-lens"
export default function FocusLensDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FocusLens src="/avatars/people/02.jpg" />
    </VelocityViewportCanvas>
  )
}
