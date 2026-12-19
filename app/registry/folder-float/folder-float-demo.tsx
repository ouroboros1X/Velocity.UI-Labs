"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import FolderFloat from "@/components/velocity/rb/folder-float"
export default function FolderFloatDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={false}>
      <FolderFloat />
    </VelocityViewportCanvas>
  )
}
