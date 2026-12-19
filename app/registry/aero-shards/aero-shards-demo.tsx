"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import AeroShards from "@/components/velocity/rb/aero-shards"
export default function AeroShardsDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <AeroShards />
    </VelocityViewportCanvas>
  )
}
