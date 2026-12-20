"use client"

import { TeamSsoEnforcerBlock, type TeamSsoEnforcerBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/team-sso-enforcer-block"

export function Demo({ variant = "Policy" }: { variant?: string }) {
  return <TeamSsoEnforcerBlock variant={variant as TeamSsoEnforcerBlockVariant} />
}

export default Demo
