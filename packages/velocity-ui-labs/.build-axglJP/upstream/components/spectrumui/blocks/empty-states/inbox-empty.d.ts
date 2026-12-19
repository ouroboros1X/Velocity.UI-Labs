import * as React from 'react';
export type InboxEmptyVariant = 'Cleared' | 'Snoozed' | 'Minimal';
export interface InboxStat {
    label: string;
    value: string;
}
export interface InboxEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    stats?: InboxStat[];
    snoozedCount?: number;
    archiveLabel?: string;
    variant?: InboxEmptyVariant;
    className?: string;
}
export declare function InboxEmpty({ panelTitle, title, description, stats, snoozedCount, archiveLabel, variant, className, }: InboxEmptyProps): React.JSX.Element;
