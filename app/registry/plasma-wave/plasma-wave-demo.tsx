"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PlasmaWave from "@/components/velocity/rb/plasma-wave"
export default function PlasmaWaveDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PlasmaWave />
    </VelocityViewportCanvas>
  )
}
