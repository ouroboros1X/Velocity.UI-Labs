"use client"

import { DeploymentLogsBlock, type DeploymentLogsBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/deployment-logs-block"

export function Demo({ variant = "Live" }: { variant?: string }) {
  return <DeploymentLogsBlock variant={variant as DeploymentLogsBlockVariant} />
}

export default Demo
