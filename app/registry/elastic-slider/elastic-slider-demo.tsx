"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ElasticSlider from "@/components/velocity/rb/elastic-slider"
export default function ElasticSliderDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <ElasticSlider />
    </VelocityViewportCanvas>
  )
}
