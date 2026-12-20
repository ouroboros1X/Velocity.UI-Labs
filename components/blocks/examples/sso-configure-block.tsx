"use client"

import { SsoConfigureBlock, type SsoConfigureBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/sso-configure-block"

export function Demo({ variant = "SAML" }: { variant?: string }) {
  return <SsoConfigureBlock variant={variant as SsoConfigureBlockVariant} />
}

export default Demo
