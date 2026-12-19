"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ShapeGrid from "@/components/velocity/rb/shape-grid"
export default function ShapeGridDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <ShapeGrid />
    </VelocityViewportCanvas>
  )
}
