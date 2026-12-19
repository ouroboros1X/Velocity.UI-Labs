"use client"

import { IncidentPostmortemBlock, type IncidentPostmortemBlockVariant } from "@/components/spectrumui/blocks/tables/incident-postmortem-block"

export function Demo({ variant = "Full" }: { variant?: string }) {
  return <IncidentPostmortemBlock variant={variant as IncidentPostmortemBlockVariant} />
}

export default Demo
