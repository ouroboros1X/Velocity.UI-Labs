"use client"

import { Layers, ShieldCheck, Sparkles, Terminal } from "lucide-react"
import { BentoCard, BentoGrid } from "@/components/spectrumui/bento-grid"

export default function BentoGridDemo() {
  return (
    <div className="w-full p-4">
      <BentoGrid columns={3}>
        <BentoCard
          colSpan={2}
          icon={<Layers className="size-4" />}
          title="Unified Component Registry"
          description="Every primitive ships with live preview, TypeScript source, package export and MCP metadata."
          ctaLabel="Browse catalog"
        />
        <BentoCard
          icon={<Sparkles className="size-4" />}
          title="Adaptive Motion"
          description="Canvas and CSS effects automatically pause offscreen and honor reduced motion."
        />
        <BentoCard
          icon={<Terminal className="size-4" />}
          title="CLI & Copy-Install"
          description="Install standalone components with zero circular registry dependencies."
        />
        <BentoCard
          colSpan={2}
          icon={<ShieldCheck className="size-4" />}
          title="Original Implementations"
          description="Independently authored React & TypeScript components across all ten UI ecosystems."
        />
      </BentoGrid>
    </div>
  )
}
