"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import RippleDistortion from "@/components/velocity/rb/ripple-distortion"
export default function RippleDistortionDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <RippleDistortion />
    </VelocityViewportCanvas>
  )
}
