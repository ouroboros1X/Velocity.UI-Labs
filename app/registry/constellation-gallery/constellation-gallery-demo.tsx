"use client"

import * as React from "react"
import { ConstellationGallery, type ConstellationLayout } from "@/components/spectrumui/constellation-gallery"

const cards = [
  { id: "1", title: "Neural Shaders", tag: "01", gradient: "linear-gradient(135deg,#0284c7,#4f46e5)" },
  { id: "2", title: "3D Telemetry", tag: "02", gradient: "linear-gradient(135deg,#7c3aed,#db2777)" },
  { id: "3", title: "Spatial UI", tag: "03", gradient: "linear-gradient(135deg,#059669,#0d9488)" },
  { id: "4", title: "Edge Agents", tag: "04", gradient: "linear-gradient(135deg,#ea580c,#e11d48)" },
  { id: "5", title: "Design Tokens", tag: "05", gradient: "linear-gradient(135deg,#2563eb,#06b6d4)" },
]

export default function ConstellationGalleryDemo() {
  const [layout, setLayout] = React.useState<ConstellationLayout>("constellation")

  return (
    <div className="w-full space-y-3">
      <div className="flex justify-center gap-1.5">
        {(["constellation", "helix", "ring"] as ConstellationLayout[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setLayout(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              layout === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <ConstellationGallery items={cards} layout={layout} />
    </div>
  )
}
