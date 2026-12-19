"use client"

import { OauthAppPermissionsBlock, type OauthAppPermissionsBlockVariant } from "@/components/spectrumui/blocks/ai-assistants/oauth-app-permissions-block"

export function Demo({ variant = "Consent" }: { variant?: string }) {
  return <OauthAppPermissionsBlock variant={variant as OauthAppPermissionsBlockVariant} />
}

export default Demo
