"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import VoicePill from "@/components/velocity/rb/voice-pill"
export default function VoicePillDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <VoicePill />
    </VelocityViewportCanvas>
  )
}
