"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import SwarmCursor from "@/components/velocity/rb/swarm-cursor"
export default function SwarmCursorDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <SwarmCursor />
    </VelocityViewportCanvas>
  )
}
