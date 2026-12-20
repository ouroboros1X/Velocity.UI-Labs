"use client"

import { LlmEvalBenchmarkBlock, type LlmEvalBenchmarkBlockVariant } from "@/components/velocity/library/blocks/charts/llm-eval-benchmark-block"

export function Demo({ variant = "Accuracy" }: { variant?: string }) {
  return <LlmEvalBenchmarkBlock variant={variant as LlmEvalBenchmarkBlockVariant} />
}

export default Demo
