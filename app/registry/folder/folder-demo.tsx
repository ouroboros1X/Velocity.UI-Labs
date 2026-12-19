"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import Folder from "@/components/velocity/rb/folder"
export default function FolderDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <Folder />
    </VelocityViewportCanvas>
  )
}
