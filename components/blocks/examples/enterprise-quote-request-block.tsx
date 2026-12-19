"use client"

import { EnterpriseQuoteRequestBlock, type EnterpriseQuoteRequestBlockVariant } from "@/components/spectrumui/blocks/pricing/enterprise-quote-request-block"

export function Demo({ variant = "Builder" }: { variant?: string }) {
  return <EnterpriseQuoteRequestBlock variant={variant as EnterpriseQuoteRequestBlockVariant} />
}

export default Demo
