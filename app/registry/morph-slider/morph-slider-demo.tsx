"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MorphSlider from "@/components/velocity/rb/morph-slider"
export default function MorphSliderDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MorphSlider />
    </VelocityViewportCanvas>
  )
}
