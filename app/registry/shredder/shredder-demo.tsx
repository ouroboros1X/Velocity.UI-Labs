"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Shredder from "@/components/velocity/rb/shredder"
export default function ShredderDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <Shredder renderItem={() => <div className="rounded-lg border p-3 text-xs">Velocity Invoice #042</div>} />
    </VelocityViewportCanvas>
  )
}
