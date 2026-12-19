"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import HoloMosaic from "@/components/velocity/rb/holo-mosaic"
export default function HoloMosaicDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <HoloMosaic />
    </VelocityViewportCanvas>
  )
}
