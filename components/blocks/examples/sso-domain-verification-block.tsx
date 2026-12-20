"use client"

import { SsoDomainVerificationBlock, type SsoDomainVerificationBlockVariant } from "@/components/velocity/library/blocks/tables/sso-domain-verification-block"

export function Demo({ variant = "List" }: { variant?: string }) {
  return <SsoDomainVerificationBlock variant={variant as SsoDomainVerificationBlockVariant} />
}

export default Demo
