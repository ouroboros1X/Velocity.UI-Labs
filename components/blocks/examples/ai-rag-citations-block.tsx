"use client"

import { AiRagCitationsBlock, type AiRagCitationsBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/ai-rag-citations-block"

export function Demo({ variant = "Citations" }: { variant?: string }) {
  return <AiRagCitationsBlock variant={variant as AiRagCitationsBlockVariant} />
}

export default Demo
