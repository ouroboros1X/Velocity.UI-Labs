"use client"

import { AiPromptLibraryBlock, type AiPromptLibraryBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/ai-prompt-library-block"

export function Demo({ variant = "Studio" }: { variant?: string }) {
  return <AiPromptLibraryBlock variant={variant as AiPromptLibraryBlockVariant} />
}

export default Demo
