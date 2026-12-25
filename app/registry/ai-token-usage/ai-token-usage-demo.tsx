"use client"

import { AiTokenUsage } from "@/components/velocity/widgets/ai-telemetry/ai-token-usage"

export default function AiTokenUsageDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <AiTokenUsage />
    </div>
  )
}
