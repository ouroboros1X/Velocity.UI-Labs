"use client";
import { KanbanSprintBoard } from '@/components/velocity/library/blocks/ai-assistants/kanban-sprint-board';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <KanbanSprintBoard variant={variant as 'ThreeColumn' | 'Compact'} />;
export default function Demo({ variant = "ThreeColumn" }: { variant?: string }) { return renderDemo(variant) }
