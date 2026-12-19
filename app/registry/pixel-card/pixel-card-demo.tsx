"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PixelCard from "@/components/velocity/rb/pixel-card"
export default function PixelCardDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <PixelCard />
    </VelocityViewportCanvas>
  )
}
