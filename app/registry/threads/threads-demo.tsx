"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Threads from "@/components/velocity/rb/threads"
export default function ThreadsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Threads />
    </VelocityViewportCanvas>
  )
}
