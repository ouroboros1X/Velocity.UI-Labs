import * as React from 'react';
export type WebhookEmptyVariant = 'Listening' | 'Received';
export interface WebhookEvent {
    id: string;
    type: string;
    status: number;
    at: string;
}
export interface WebhookEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    endpoint?: string;
    snippet?: string;
    testLabel?: string;
    firstEvent?: WebhookEvent;
    onTest?: () => void;
    variant?: WebhookEmptyVariant;
    className?: string;
}
export declare function WebhookEmpty({ panelTitle, title, description, endpoint, snippet, testLabel, firstEvent, onTest, variant, className, }: WebhookEmptyProps): React.JSX.Element;
