"use client"

import { MultiTenantOrgSwitcherBlock, type MultiTenantOrgSwitcherBlockVariant } from "@/components/velocity/library/blocks/tables/multi-tenant-org-switcher-block"

export function Demo({ variant = "List" }: { variant?: string }) {
  return <MultiTenantOrgSwitcherBlock variant={variant as MultiTenantOrgSwitcherBlockVariant} />
}

export default Demo
