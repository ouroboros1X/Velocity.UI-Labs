"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LetterGlitch from "@/components/velocity/rb/letter-glitch"
export default function LetterGlitchDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LetterGlitch />
    </VelocityViewportCanvas>
  )
}
