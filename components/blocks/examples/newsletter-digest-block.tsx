"use client"

import { NewsletterDigestBlock, type NewsletterDigestBlockVariant } from "@/components/velocity/library/blocks/footers/newsletter-digest-block"

export function Demo({ variant = "Split" }: { variant?: string }) {
  return <NewsletterDigestBlock variant={variant as NewsletterDigestBlockVariant} />
}

export default Demo
