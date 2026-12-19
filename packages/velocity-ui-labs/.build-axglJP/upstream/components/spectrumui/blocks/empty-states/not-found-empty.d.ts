import * as React from 'react';
export type NotFoundEmptyVariant = 'Search' | 'Links';
export interface Destination {
    label: string;
    path: string;
}
export interface NotFoundEmptyProps {
    panelTitle?: string;
    code?: string;
    title?: string;
    description?: string;
    /** The path that failed. Print it — people mistype and want to see it. */
    attempted?: string;
    destinations?: Destination[];
    homeLabel?: string;
    variant?: NotFoundEmptyVariant;
    className?: string;
}
export declare function NotFoundEmpty({ panelTitle, code, title, description, attempted, destinations, homeLabel, variant, className, }: NotFoundEmptyProps): React.JSX.Element;
