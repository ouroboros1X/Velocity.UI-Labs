import * as React from 'react';
export type NotificationEmptyVariant = 'Default' | 'Quiet hours';
export interface NotificationChannel {
    id: string;
    label: string;
    detail: string;
    enabled: boolean;
}
export interface NotificationEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    channels?: NotificationChannel[];
    quietUntil?: string;
    settingsLabel?: string;
    onToggle?: (id: string, enabled: boolean) => void;
    variant?: NotificationEmptyVariant;
    className?: string;
}
export declare function NotificationEmpty({ panelTitle, title, description, channels, quietUntil, settingsLabel, onToggle, variant, className, }: NotificationEmptyProps): React.JSX.Element;
