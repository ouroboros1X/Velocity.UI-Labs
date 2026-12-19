"use client"

import { StoryPlayer, type StorySlide } from "@/components/spectrumui/story-player"

const STORIES: readonly StorySlide[] = [
  { id: "s1", title: "Typed Component Registry", subtitle: "Every primitive ships with live preview, TypeScript exports and MCP schema.", accent: "#38bdf8" },
  { id: "s2", title: "Adaptive Motion Engine", subtitle: "Canvas effects pause automatically offscreen and respect reduced motion.", accent: "#a855f7" },
  { id: "s3", title: "Zero Vendor Lock-In", subtitle: "Install via npm package or copy standalone TSX source directly.", accent: "#ec4899" },
]

export default function StoryPlayerDemo() {
  return (
    <div className="flex justify-center p-4">
      <StoryPlayer stories={STORIES} />
    </div>
  )
}
