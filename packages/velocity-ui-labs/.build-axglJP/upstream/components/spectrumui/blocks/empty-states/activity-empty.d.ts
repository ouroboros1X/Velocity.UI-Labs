import * as React from 'react';
export type ActivityEmptyVariant = 'Timeline' | 'Compact';
export interface ActivitySeed {
    label: string;
    detail: string;
    at: string;
}
export interface ActivityEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** The one thing that has happened. Every account has at least this. */
    seed?: ActivitySeed;
    auditLabel?: string;
    variant?: ActivityEmptyVariant;
    className?: string;
}
export declare function ActivityEmpty({ panelTitle, title, description, seed, auditLabel, variant, className, }: ActivityEmptyProps): React.JSX.Element;
