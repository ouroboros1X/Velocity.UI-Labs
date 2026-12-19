"use client"

import { ReleaseRoadmapKanbanBlock, type ReleaseRoadmapKanbanBlockVariant } from "@/components/spectrumui/blocks/tables/release-roadmap-kanban-block"

export function Demo({ variant = "Board" }: { variant?: string }) {
  return <ReleaseRoadmapKanbanBlock variant={variant as ReleaseRoadmapKanbanBlockVariant} />
}

export default Demo
