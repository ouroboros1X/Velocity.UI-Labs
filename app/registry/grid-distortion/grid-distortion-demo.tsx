"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import GridDistortion from "@/components/velocity/rb/grid-distortion"
export default function GridDistortionDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GridDistortion imageSrc="/avatars/people/01.jpg" className="h-52 w-full" />
    </VelocityViewportCanvas>
  )
}
