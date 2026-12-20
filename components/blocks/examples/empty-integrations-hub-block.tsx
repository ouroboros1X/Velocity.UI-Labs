"use client"

import { EmptyIntegrationsHubBlock, type EmptyIntegrationsHubBlockVariant } from "@/components/velocity/library/blocks/empty-states/empty-integrations-hub-block"

export function Demo({ variant = "Cards" }: { variant?: string }) {
  return <EmptyIntegrationsHubBlock variant={variant as EmptyIntegrationsHubBlockVariant} />
}

export default Demo
