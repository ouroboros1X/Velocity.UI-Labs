"use client";
import { BentoAnalyticsBlock } from '@/components/velocity/library/blocks/charts/bento-analytics-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <BentoAnalyticsBlock variant={variant as 'Grid' | 'Compact'} />;
export default function Demo({ variant = "Grid" }: { variant?: string }) { return renderDemo(variant) }
