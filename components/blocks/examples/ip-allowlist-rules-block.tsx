"use client"

import { IpAllowlistRulesBlock, type IpAllowlistRulesBlockVariant } from "@/components/velocity/library/blocks/tables/ip-allowlist-rules-block"

export function Demo({ variant = "CIDR" }: { variant?: string }) {
  return <IpAllowlistRulesBlock variant={variant as IpAllowlistRulesBlockVariant} />
}

export default Demo
