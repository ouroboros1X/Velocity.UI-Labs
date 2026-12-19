"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FaultyTerminal from "@/components/velocity/rb/faulty-terminal"
export default function FaultyTerminalDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <FaultyTerminal />
    </VelocityViewportCanvas>
  )
}
