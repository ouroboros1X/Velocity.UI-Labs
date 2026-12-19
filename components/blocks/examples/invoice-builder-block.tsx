"use client";
import { InvoiceBuilderBlock } from '@/components/spectrumui/blocks/pricing/invoice-builder-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <InvoiceBuilderBlock variant={variant as 'Editor' | 'Compact'} />;
export default function Demo({ variant = "Editor" }: { variant?: string }) { return renderDemo(variant) }
