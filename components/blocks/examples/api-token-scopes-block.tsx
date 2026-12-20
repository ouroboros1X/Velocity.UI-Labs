"use client"

import { ApiTokenScopesBlock, type ApiTokenScopesBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/api-token-scopes-block"

export function Demo({ variant = "Creator" }: { variant?: string }) {
  return <ApiTokenScopesBlock variant={variant as ApiTokenScopesBlockVariant} />
}

export default Demo
