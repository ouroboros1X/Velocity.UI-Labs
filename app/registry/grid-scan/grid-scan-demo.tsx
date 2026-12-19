"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import { GridScan as GridScan } from "@/components/velocity/rb/grid-scan"
export default function GridScanDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <GridScan />
    </VelocityViewportCanvas>
  )
}
