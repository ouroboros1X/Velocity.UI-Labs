"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ReflectiveCard from "@/components/velocity/rb/reflective-card"
export default function ReflectiveCardDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ReflectiveCard />
    </VelocityViewportCanvas>
  )
}
