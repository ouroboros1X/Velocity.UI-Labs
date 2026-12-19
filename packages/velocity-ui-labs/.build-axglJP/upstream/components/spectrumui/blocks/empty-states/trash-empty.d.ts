import * as React from 'react';
export type TrashEmptyVariant = 'Default' | 'Retention';
export interface TrashEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    retentionDays?: number;
    /** Items still inside the retention window. Zero is the whole point here. */
    scheduled?: number;
    restoreLabel?: string;
    variant?: TrashEmptyVariant;
    className?: string;
}
export declare function TrashEmpty({ panelTitle, title, description, retentionDays, scheduled, restoreLabel, variant, className, }: TrashEmptyProps): React.JSX.Element;
