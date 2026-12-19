import * as React from 'react';
export type ErrorEmptyVariant = 'Error' | 'Details' | 'Recovered';
export interface ErrorEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** The one string support will ask for. Make it copyable, always. */
    errorId?: string;
    detail?: string;
    retryLabel?: string;
    reportLabel?: string;
    onRetry?: () => void;
    variant?: ErrorEmptyVariant;
    className?: string;
}
export declare function ErrorEmpty({ panelTitle, title, description, errorId, detail, retryLabel, reportLabel, onRetry, variant, className, }: ErrorEmptyProps): React.JSX.Element;
