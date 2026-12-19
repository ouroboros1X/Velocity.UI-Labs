"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SignalOrb from "@/components/velocity/rb/signal-orb"
export default function SignalOrbDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SignalOrb />
    </VelocityViewportCanvas>
  )
}
