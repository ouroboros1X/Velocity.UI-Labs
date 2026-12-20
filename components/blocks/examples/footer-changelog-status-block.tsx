"use client"

import { FooterChangelogStatusBlock, type FooterChangelogStatusBlockVariant } from "@/components/velocity/library/blocks/footers/footer-changelog-status-block"

export function Demo({ variant = "Minimal" }: { variant?: string }) {
  return <FooterChangelogStatusBlock variant={variant as FooterChangelogStatusBlockVariant} />
}

export default Demo
