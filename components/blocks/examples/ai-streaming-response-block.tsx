"use client"

import { AiStreamingResponseBlock, type AiStreamingResponseBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/ai-streaming-response-block"

export function Demo({ variant = "Card" }: { variant?: string }) {
  return <AiStreamingResponseBlock variant={variant as AiStreamingResponseBlockVariant} />
}

export default Demo
