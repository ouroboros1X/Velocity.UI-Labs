"use client"

import { SlackIntegrationMapperBlock, type SlackIntegrationMapperBlockVariant } from "@/components/velocity/library/blocks/tables/slack-integration-mapper-block"

export function Demo({ variant = "Channels" }: { variant?: string }) {
  return <SlackIntegrationMapperBlock variant={variant as SlackIntegrationMapperBlockVariant} />
}

export default Demo
