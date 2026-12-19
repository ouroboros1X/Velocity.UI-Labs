"use client"

import { ContributionGraph } from "@/components/spectrumui/contribution-graph"

export default function ContributionGraphDemo() {
  return (
    <div className="flex justify-center">
      <ContributionGraph weeks={18} />
    </div>
  )
}
