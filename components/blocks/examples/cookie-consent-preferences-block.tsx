"use client"

import { CookieConsentPreferencesBlock, type CookieConsentPreferencesBlockVariant } from "@/components/velocity/library/blocks/footers/cookie-consent-preferences-block"

export function Demo({ variant = "Banner" }: { variant?: string }) {
  return <CookieConsentPreferencesBlock variant={variant as CookieConsentPreferencesBlockVariant} />
}

export default Demo
