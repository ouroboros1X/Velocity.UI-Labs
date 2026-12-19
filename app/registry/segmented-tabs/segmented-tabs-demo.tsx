"use client"

import { SegmentedTabs } from "@/components/spectrumui/segmented-tabs"

const tabs = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code", badge: "TSX" },
  { id: "props", label: "Props" },
]

export default function SegmentedTabsDemo() {
  return (
    <div className="flex justify-center">
      <SegmentedTabs items={tabs} />
    </div>
  )
}
