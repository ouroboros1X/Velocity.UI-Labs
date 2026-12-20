"use client";
import { DiffInspectorBlock } from '@/components/velocity/library/blocks/tables/diff-inspector-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <DiffInspectorBlock variant={variant as 'Unified' | 'Compact'} />;
export default function Demo({ variant = "Unified" }: { variant?: string }) { return renderDemo(variant) }
