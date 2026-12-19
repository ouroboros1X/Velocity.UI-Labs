"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FlexCarousel from "@/components/velocity/rb/flex-carousel"
export default function FlexCarouselDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FlexCarousel />
    </VelocityViewportCanvas>
  )
}
