"use client"

import { EnterpriseQuoteRequestBlock, type EnterpriseQuoteRequestBlockVariant } from "@/components/velocity/library/blocks/pricing/enterprise-quote-request-block"

export function Demo({ variant = "Builder" }: { variant?: string }) {
  return <EnterpriseQuoteRequestBlock variant={variant as EnterpriseQuoteRequestBlockVariant} />
}

export default Demo
