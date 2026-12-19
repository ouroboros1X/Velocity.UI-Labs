"use client"

import { WorkspaceDangerZoneBlock, type WorkspaceDangerZoneBlockVariant } from "@/components/spectrumui/blocks/empty-states/workspace-danger-zone-block"

export function Demo({ variant = "Confirm" }: { variant?: string }) {
  return <WorkspaceDangerZoneBlock variant={variant as WorkspaceDangerZoneBlockVariant} />
}

export default Demo
