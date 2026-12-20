"use client"

import { UsageQuotaUpgradeBlock, type UsageQuotaUpgradeBlockVariant } from "@/components/velocity/library/blocks/pricing/usage-quota-upgrade-block"

export function Demo({ variant = "Warning" }: { variant?: string }) {
  return <UsageQuotaUpgradeBlock variant={variant as UsageQuotaUpgradeBlockVariant} />
}

export default Demo
