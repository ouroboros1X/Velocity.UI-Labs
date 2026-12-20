"use client";
import { CohortHeatmapBlock } from '@/components/velocity/library/blocks/charts/cohort-heatmap-block';
const renderDemo: (variant: string) => React.ReactNode = (variant) => <CohortHeatmapBlock variant={variant as 'Users' | 'Revenue'} />;
export default function Demo({ variant = "Users" }: { variant?: string }) { return renderDemo(variant) }
