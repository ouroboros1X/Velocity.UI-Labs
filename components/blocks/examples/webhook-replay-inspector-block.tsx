"use client"

import { WebhookReplayInspectorBlock, type WebhookReplayInspectorBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/webhook-replay-inspector-block"

export function Demo({ variant = "Inspector" }: { variant?: string }) {
  return <WebhookReplayInspectorBlock variant={variant as WebhookReplayInspectorBlockVariant} />
}

export default Demo
