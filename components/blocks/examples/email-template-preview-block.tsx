"use client"

import { EmailTemplatePreviewBlock, type EmailTemplatePreviewBlockVariant } from "@/components/velocity/library/blocks/footers/email-template-preview-block"

export function Demo({ variant = "Desktop" }: { variant?: string }) {
  return <EmailTemplatePreviewBlock variant={variant as EmailTemplatePreviewBlockVariant} />
}

export default Demo
