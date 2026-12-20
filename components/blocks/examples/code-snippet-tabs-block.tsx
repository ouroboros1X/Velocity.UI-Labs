"use client"

import { CodeSnippetTabsBlock, type CodeSnippetTabsBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/code-snippet-tabs-block"

export function Demo({ variant = "SDK" }: { variant?: string }) {
  return <CodeSnippetTabsBlock variant={variant as CodeSnippetTabsBlockVariant} />
}

export default Demo
