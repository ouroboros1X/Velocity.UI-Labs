"use client"

import { ElasticReel } from "@/components/spectrumui/elastic-reel"

const slides = [
  { id: "1", title: "Spatial Shaders", caption: "Interactive Canvas2D backdrops with zero external dependencies.", gradient: "linear-gradient(135deg,#0284c7,#1e3a8a)" },
  { id: "2", title: "Data Systems", caption: "Sortable tables, timelines, dials and 3D geospatial globes.", gradient: "linear-gradient(135deg,#7c3aed,#312e81)" },
  { id: "3", title: "AI Interfaces", caption: "Subagent cards, traces, reasoning and token diff code viewers.", gradient: "linear-gradient(135deg,#059669,#064e3b)" },
  { id: "4", title: "Design Tokens", caption: "Cohesive light and dark mode contrast across every primitive.", gradient: "linear-gradient(135deg,#be123c,#4c0519)" },
]

export default function ElasticReelDemo() {
  return <ElasticReel items={slides} />
}
