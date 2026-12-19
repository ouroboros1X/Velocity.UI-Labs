"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import CircularGallery from "@/components/velocity/rb/circular-gallery"
export default function CircularGalleryDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <CircularGallery />
    </VelocityViewportCanvas>
  )
}
