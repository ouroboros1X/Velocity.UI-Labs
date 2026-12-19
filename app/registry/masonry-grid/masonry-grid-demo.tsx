"use client"

import { MasonryGrid } from "@/components/spectrumui/masonry-grid"

const cards = [
  { title: "Telemetry", body: "Compact status indicator.", tall: "h-24" },
  { title: "Registry Graph", body: "Variable height block showcasing column flow packing cleanly across breakpoints.", tall: "h-40" },
  { title: "MCP Integration", body: "Structured search + props.", tall: "h-28" },
  { title: "Zero Vendor Lock-In", body: "Copy standalone TypeScript directly into components/.", tall: "h-36" },
  { title: "Theme Tokens", body: "Dark & light adaptive classes.", tall: "h-24" },
  { title: "Motion Guard", body: "Automatic prefers-reduced-motion pause built in across canvas engines.", tall: "h-32" },
]

export default function MasonryGridDemo() {
  return (
    <MasonryGrid columns={3} className="w-full">
      {cards.map((c) => (
        <div
          key={c.title}
          className={`flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 ${c.tall}`}
        >
          <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{c.title}</h4>
          <p className="text-[11px] text-neutral-500">{c.body}</p>
        </div>
      ))}
    </MasonryGrid>
  )
}
