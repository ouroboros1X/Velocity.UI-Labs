"use client"

import { FooterMultiColumnLegalBlock, type FooterMultiColumnLegalBlockVariant } from "@/components/velocity/library/blocks/footers/footer-multi-column-legal-block"

export function Demo({ variant = "Columns" }: { variant?: string }) {
  return <FooterMultiColumnLegalBlock variant={variant as FooterMultiColumnLegalBlockVariant} />
}

export default Demo
