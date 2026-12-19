import * as React from 'react';
export type ChartEmptyVariant = 'Bars' | 'Line';
export interface ChartEmptyProps {
    panelTitle?: string;
    meta?: string;
    title?: string;
    description?: string;
    /** Seven values, 0 to 1. The demo springs them up when the reader asks for them. */
    sample?: number[];
    labels?: string[];
    loadLabel?: string;
    onLoad?: () => void;
    variant?: ChartEmptyVariant;
    className?: string;
}
export declare function ChartEmpty({ panelTitle, meta, title, description, sample, labels, loadLabel, onLoad, variant, className, }: ChartEmptyProps): React.JSX.Element;
