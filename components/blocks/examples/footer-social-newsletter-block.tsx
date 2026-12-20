"use client"

import { FooterSocialNewsletterBlock, type FooterSocialNewsletterBlockVariant } from "@/components/velocity/library/blocks/footers/footer-social-newsletter-block"

export function Demo({ variant = "Modern" }: { variant?: string }) {
  return <FooterSocialNewsletterBlock variant={variant as FooterSocialNewsletterBlockVariant} />
}

export default Demo
