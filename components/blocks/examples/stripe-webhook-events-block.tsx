"use client"

import { StripeWebhookEventsBlock, type StripeWebhookEventsBlockVariant } from "@/components/velocity/library/blocks/tables/stripe-webhook-events-block"

export function Demo({ variant = "Stream" }: { variant?: string }) {
  return <StripeWebhookEventsBlock variant={variant as StripeWebhookEventsBlockVariant} />
}

export default Demo
