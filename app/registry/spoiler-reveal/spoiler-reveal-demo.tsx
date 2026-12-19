"use client"

import { SpoilerReveal } from "@/components/spectrumui/spoiler-reveal"

export default function SpoilerRevealDemo() {
  return (
    <SpoilerReveal maxHeight={84} className="mx-auto">
      <p>
        Velocity UI compiles standalone React + TypeScript components directly into your project without vendor lock-in.
        Every primitive ships with live previews, shadcn-compatible registry JSON payloads, interactive demos, dark and
        light theme support, and full Model Context Protocol (MCP) discovery so AI coding assistants can search,
        inspect props, and install verified components cleanly.
      </p>
    </SpoilerReveal>
  )
}
