"use client"
import { VelocityViewportCanvas } from "@/components/velocity/velocity-viewport-canvas"
import LightTunnel from "@/components/velocity/rb/light-tunnel"
export default function LightTunnelDemo() {
  return (
    <VelocityViewportCanvas requireWebGL={true}>
      <LightTunnel />
    </VelocityViewportCanvas>
  )
}
