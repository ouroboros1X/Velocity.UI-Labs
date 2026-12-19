"use client"

import { CustomerNpsSurveyBlock, type CustomerNpsSurveyBlockVariant } from "@/components/spectrumui/blocks/pricing/customer-nps-survey-block"

export function Demo({ variant = "Standard" }: { variant?: string }) {
  return <CustomerNpsSurveyBlock variant={variant as CustomerNpsSurveyBlockVariant} />
}

export default Demo
