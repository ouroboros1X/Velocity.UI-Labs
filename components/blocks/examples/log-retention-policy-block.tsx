"use client"

import { LogRetentionPolicyBlock, type LogRetentionPolicyBlockVariant } from "@/components/velocity/library/blocks/tables/log-retention-policy-block"

export function Demo({ variant = "Tiers" }: { variant?: string }) {
  return <LogRetentionPolicyBlock variant={variant as LogRetentionPolicyBlockVariant} />
}

export default Demo
