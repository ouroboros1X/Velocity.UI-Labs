"use client"

import { AiSystemPromptEditorBlock, type AiSystemPromptEditorBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/ai-system-prompt-editor-block"

export function Demo({ variant = "Editor" }: { variant?: string }) {
  return <AiSystemPromptEditorBlock variant={variant as AiSystemPromptEditorBlockVariant} />
}

export default Demo
