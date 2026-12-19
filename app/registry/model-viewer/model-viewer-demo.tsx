"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import ModelViewer from "@/components/velocity/rb/model-viewer"
export default function ModelViewerDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <ModelViewer url="/assets/velocity/3d/watch.glb" width={320} height={240} />
    </VelocityViewportCanvas>
  )
}
