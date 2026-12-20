"use client";
import { WebhookTesterBlock } from '@/components/velocity/library/blocks/ai-assistants/webhook-tester-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <WebhookTesterBlock variant={variant as 'Console' | 'Compact'} />;
export default function Demo({ variant = "Console" }: { variant?: string }) { return renderDemo(variant) }
