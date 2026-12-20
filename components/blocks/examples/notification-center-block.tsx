"use client";
import { NotificationCenterBlock } from '@/components/velocity/library/blocks/ai-assistants/notification-center-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <NotificationCenterBlock variant={variant as 'Inbox' | 'Compact'} />;
export default function Demo({ variant = "Inbox" }: { variant?: string }) { return renderDemo(variant) }
