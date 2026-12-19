"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ElasticMesh from "@/components/velocity/rb/elastic-mesh"
export default function ElasticMeshDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ElasticMesh />
    </VelocityViewportCanvas>
  )
}
