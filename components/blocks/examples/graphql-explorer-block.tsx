"use client";
import { GraphQLExplorerBlock } from '@/components/velocity/library/blocks/ai-assistants/graphql-explorer-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <GraphQLExplorerBlock variant={variant as 'Split' | 'Stacked'} />;
export default function Demo({ variant = "Split" }: { variant?: string }) { return renderDemo(variant) }
