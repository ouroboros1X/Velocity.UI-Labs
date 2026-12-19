"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import MagnetLines from "@/components/velocity/rb/magnet-lines"
export default function MagnetLinesDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <MagnetLines />
    </VelocityViewportCanvas>
  )
}
