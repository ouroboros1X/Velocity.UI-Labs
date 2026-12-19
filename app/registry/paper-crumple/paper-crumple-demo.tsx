"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import PaperCrumple from "@/components/velocity/rb/paper-crumple"
export default function PaperCrumpleDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <PaperCrumple src="/avatars/people/03.jpg" />
    </VelocityViewportCanvas>
  )
}
