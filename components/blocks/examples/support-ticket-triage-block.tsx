"use client"

import { SupportTicketTriageBlock, type SupportTicketTriageBlockVariant } from "@/components/spectrumui/blocks/tables/support-ticket-triage-block"

export function Demo({ variant = "Queue" }: { variant?: string }) {
  return <SupportTicketTriageBlock variant={variant as SupportTicketTriageBlockVariant} />
}

export default Demo
