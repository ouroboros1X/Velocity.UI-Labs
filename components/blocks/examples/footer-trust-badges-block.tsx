"use client"

import { FooterTrustBadgesBlock, type FooterTrustBadgesBlockVariant } from "@/components/velocity/library/blocks/footers/footer-trust-badges-block"

export function Demo({ variant = "Badges" }: { variant?: string }) {
  return <FooterTrustBadgesBlock variant={variant as FooterTrustBadgesBlockVariant} />
}

export default Demo
