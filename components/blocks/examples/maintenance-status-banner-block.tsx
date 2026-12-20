"use client"

import { MaintenanceStatusBannerBlock, type MaintenanceStatusBannerBlockVariant } from "@/components/velocity/library/blocks/empty-states/maintenance-status-banner-block"

export function Demo({ variant = "Scheduled" }: { variant?: string }) {
  return <MaintenanceStatusBannerBlock variant={variant as MaintenanceStatusBannerBlockVariant} />
}

export default Demo
