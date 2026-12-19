"use client"

import { TeamSsoEnforcerBlock, type TeamSsoEnforcerBlockVariant } from "@/components/spectrumui/blocks/ai-assistants/team-sso-enforcer-block"

export function Demo({ variant = "Policy" }: { variant?: string }) {
  return <TeamSsoEnforcerBlock variant={variant as TeamSsoEnforcerBlockVariant} />
}

export default Demo
