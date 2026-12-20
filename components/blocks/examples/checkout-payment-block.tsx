"use client";
import { CheckoutPaymentBlock } from '@/components/velocity/library/blocks/pricing/checkout-payment-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <CheckoutPaymentBlock variant={variant as 'Full' | 'Express'} />;
export default function Demo({ variant = "Full" }: { variant?: string }) { return renderDemo(variant) }
