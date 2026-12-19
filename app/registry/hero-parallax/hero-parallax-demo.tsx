"use client"

import { HeroParallax } from "@/components/spectrumui/hero-parallax"

const items = [
  { id: "1", title: "Neural Web", category: "Shaders", accent: "#38bdf8" },
  { id: "2", title: "Globe 3D", category: "Data", accent: "#a855f7" },
  { id: "3", title: "Cosmic Orb", category: "3D", accent: "#34d399" },
  { id: "4", title: "Code Morph", category: "DevTools", accent: "#f59e0b" },
  { id: "5", title: "Cursor Suite", category: "Motion", accent: "#f43f5e" },
  { id: "6", title: "Shader Reveal", category: "Media", accent: "#6366f1" },
]

export default function HeroParallaxDemo() {
  return <HeroParallax items={items} />
}
