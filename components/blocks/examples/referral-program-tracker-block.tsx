"use client"

import { ReferralProgramTrackerBlock, type ReferralProgramTrackerBlockVariant } from "@/components/spectrumui/blocks/pricing/referral-program-tracker-block"

export function Demo({ variant = "Dashboard" }: { variant?: string }) {
  return <ReferralProgramTrackerBlock variant={variant as ReferralProgramTrackerBlockVariant} />
}

export default Demo
