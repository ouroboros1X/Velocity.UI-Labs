"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import BlobCursor from "@/components/velocity/rb/blob-cursor"
export default function BlobCursorDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <BlobCursor />
    </VelocityViewportCanvas>
  )
}
