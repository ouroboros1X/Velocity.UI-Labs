"use client"

import { FooterSitemapNewsletterBlock, type FooterSitemapNewsletterBlockVariant } from "@/components/velocity/library/blocks/footers/footer-sitemap-newsletter-block"

export function Demo({ variant = "Full" }: { variant?: string }) {
  return <FooterSitemapNewsletterBlock variant={variant as FooterSitemapNewsletterBlockVariant} />
}

export default Demo
