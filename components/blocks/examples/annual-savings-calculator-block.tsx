"use client"

import { AnnualSavingsCalculatorBlock, type AnnualSavingsCalculatorBlockVariant } from "@/components/velocity/library/blocks/pricing/annual-savings-calculator-block"

export function Demo({ variant = "Calculator" }: { variant?: string }) {
  return <AnnualSavingsCalculatorBlock variant={variant as AnnualSavingsCalculatorBlockVariant} />
}

export default Demo
