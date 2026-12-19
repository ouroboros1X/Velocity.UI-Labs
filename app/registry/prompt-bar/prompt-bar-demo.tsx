"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PromptBar from "@/components/velocity/rb/prompt-bar"
export default function PromptBarDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PromptBar />
    </VelocityViewportCanvas>
  )
}
