"use client"

import { AiModelFallbackChainBlock, type AiModelFallbackChainBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/ai-model-fallback-chain-block"

export function Demo({ variant = "Chain" }: { variant?: string }) {
  return <AiModelFallbackChainBlock variant={variant as AiModelFallbackChainBlockVariant} />
}

export default Demo
