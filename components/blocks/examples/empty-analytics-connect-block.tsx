"use client"

import { EmptyAnalyticsConnectBlock, type EmptyAnalyticsConnectBlockVariant } from "@/components/velocity/library/blocks/empty-states/empty-analytics-connect-block"

export function Demo({ variant = "SDK" }: { variant?: string }) {
  return <EmptyAnalyticsConnectBlock variant={variant as EmptyAnalyticsConnectBlockVariant} />
}

export default Demo
