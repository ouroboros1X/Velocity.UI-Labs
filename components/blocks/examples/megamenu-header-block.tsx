"use client";
import { MegaMenuHeaderBlock } from '@/components/velocity/library/blocks/ai-assistants/megamenu-header-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <MegaMenuHeaderBlock variant={variant as 'Full' | 'Compact'} />;
export default function Demo({ variant = "Full" }: { variant?: string }) { return renderDemo(variant) }
