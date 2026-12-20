"use client"

import { FooterStatusBarBlock, type FooterStatusBarBlockVariant } from "@/components/velocity/library/blocks/footers/footer-status-bar-block"

export function Demo({ variant = "Bar" }: { variant?: string }) {
  return <FooterStatusBarBlock variant={variant as FooterStatusBarBlockVariant} />
}

export default Demo
