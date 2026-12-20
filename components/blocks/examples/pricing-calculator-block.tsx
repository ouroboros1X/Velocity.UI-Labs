"use client";
import { PricingCalculatorBlock } from '@/components/velocity/library/blocks/pricing/pricing-calculator-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <PricingCalculatorBlock variant={variant as 'Interactive' | 'Compact'} />;
export default function Demo({ variant = "Interactive" }: { variant?: string }) { return renderDemo(variant) }
