"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import InfiniteMenu from "@/components/velocity/rb/infinite-menu"
export default function InfiniteMenuDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <InfiniteMenu />
    </VelocityViewportCanvas>
  )
}
