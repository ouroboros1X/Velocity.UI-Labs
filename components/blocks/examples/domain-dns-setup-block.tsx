"use client"

import { DomainDnsSetupBlock, type DomainDnsSetupBlockVariant } from "@/components/spectrumui/blocks/tables/domain-dns-setup-block"

export function Demo({ variant = "Apex" }: { variant?: string }) {
  return <DomainDnsSetupBlock variant={variant as DomainDnsSetupBlockVariant} />
}

export default Demo
