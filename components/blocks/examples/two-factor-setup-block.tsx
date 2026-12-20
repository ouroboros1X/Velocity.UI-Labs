"use client"

import { TwoFactorSetupBlock, type TwoFactorSetupBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/two-factor-setup-block"

export function Demo({ variant = "Authenticator" }: { variant?: string }) {
  return <TwoFactorSetupBlock variant={variant as TwoFactorSetupBlockVariant} />
}

export default Demo
