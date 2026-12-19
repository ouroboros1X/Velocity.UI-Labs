import * as React from 'react';
export type FilterEmptyVariant = 'Chips' | 'Summary';
export interface ActiveFilter {
    id: string;
    label: string;
    value: string;
    /** Rows this filter alone would leave on the table. Removing it adds them back. */
    releases: number;
}
export interface FilterEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    filters?: ActiveFilter[];
    total?: number;
    clearLabel?: string;
    onChange?: (remaining: string[]) => void;
    variant?: FilterEmptyVariant;
    className?: string;
}
export declare function FilterEmpty({ panelTitle, title, description, filters, total, clearLabel, onChange, variant, className, }: FilterEmptyProps): React.JSX.Element;
