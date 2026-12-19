"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Scanner from "@/components/velocity/rb/scanner"
export default function ScannerDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Scanner />
    </VelocityViewportCanvas>
  )
}
