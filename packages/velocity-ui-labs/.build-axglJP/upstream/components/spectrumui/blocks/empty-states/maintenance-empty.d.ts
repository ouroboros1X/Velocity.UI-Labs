import * as React from 'react';
export type MaintenanceEmptyVariant = 'In progress' | 'Scheduled' | 'Done';
export interface MaintenanceStage {
    id: string;
    label: string;
    at: string;
}
export interface MaintenanceEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    stages?: MaintenanceStage[];
    /** Minutes left, counted down on the client so the server render stays stable. */
    etaMinutes?: number;
    statusLabel?: string;
    onSubscribe?: (email: string) => void;
    variant?: MaintenanceEmptyVariant;
    className?: string;
}
export declare function MaintenanceEmpty({ panelTitle, title, description, stages, etaMinutes, statusLabel, onSubscribe, variant, className, }: MaintenanceEmptyProps): React.JSX.Element;
