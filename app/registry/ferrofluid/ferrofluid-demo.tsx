"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Ferrofluid from "@/components/velocity/rb/ferrofluid"
export default function FerrofluidDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Ferrofluid />
    </VelocityViewportCanvas>
  )
}
