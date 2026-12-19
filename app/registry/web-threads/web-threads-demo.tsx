"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import WebThreads from "@/components/velocity/rb/web-threads"
export default function WebThreadsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <WebThreads />
    </VelocityViewportCanvas>
  )
}
