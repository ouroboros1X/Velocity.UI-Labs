import * as React from 'react';
export type OfflineEmptyVariant = 'Offline' | 'Reconnecting' | 'Restored';
export interface OfflineEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** Seconds on the clock before the next automatic attempt. */
    retryIn?: number;
    /** Attempts made before this screen appeared. */
    attempts?: number;
    cachedNote?: string;
    retryLabel?: string;
    onRetry?: () => void;
    variant?: OfflineEmptyVariant;
    className?: string;
}
export declare function OfflineEmpty({ panelTitle, title, description, retryIn, attempts, cachedNote, retryLabel, onRetry, variant, className, }: OfflineEmptyProps): React.JSX.Element;
