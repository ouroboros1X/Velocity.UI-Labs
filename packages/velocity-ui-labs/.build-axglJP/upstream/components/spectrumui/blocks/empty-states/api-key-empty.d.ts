import * as React from 'react';
export type ApiKeyEmptyVariant = 'Default' | 'Created' | 'Compact';
export interface ApiKeyEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** The key shown after creation. Yours comes from the server; this one is a sample. */
    sampleKey?: string;
    keyName?: string;
    createLabel?: string;
    warning?: string;
    onCreate?: () => void;
    variant?: ApiKeyEmptyVariant;
    className?: string;
}
export declare function ApiKeyEmpty({ panelTitle, title, description, sampleKey, keyName, createLabel, warning, onCreate, variant, className, }: ApiKeyEmptyProps): React.JSX.Element;
