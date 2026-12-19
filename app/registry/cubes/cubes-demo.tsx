"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import { Cubes as Cubes } from "@/components/velocity/rb/cubes"
export default function CubesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Cubes />
    </VelocityViewportCanvas>
  )
}
