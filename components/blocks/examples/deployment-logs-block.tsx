"use client"

import { DeploymentLogsBlock, type DeploymentLogsBlockVariant } from "@/components/spectrumui/blocks/ai-assistants/deployment-logs-block"

export function Demo({ variant = "Live" }: { variant?: string }) {
  return <DeploymentLogsBlock variant={variant as DeploymentLogsBlockVariant} />
}

export default Demo
