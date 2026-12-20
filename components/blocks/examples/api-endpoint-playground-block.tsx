"use client"

import { ApiEndpointPlaygroundBlock, type ApiEndpointPlaygroundBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/api-endpoint-playground-block"

export function Demo({ variant = "REST" }: { variant?: string }) {
  return <ApiEndpointPlaygroundBlock variant={variant as ApiEndpointPlaygroundBlockVariant} />
}

export default Demo
