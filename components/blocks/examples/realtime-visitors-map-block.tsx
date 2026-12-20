"use client"

import { RealtimeVisitorsMapBlock, type RealtimeVisitorsMapBlockVariant } from "@/components/velocity/library/blocks/charts/realtime-visitors-map-block"

export function Demo({ variant = "Regions" }: { variant?: string }) {
  return <RealtimeVisitorsMapBlock variant={variant as RealtimeVisitorsMapBlockVariant} />
}

export default Demo
