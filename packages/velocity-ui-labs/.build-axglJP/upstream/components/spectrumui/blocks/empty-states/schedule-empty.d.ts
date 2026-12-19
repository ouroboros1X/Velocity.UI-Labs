import * as React from 'react';
export type ScheduleEmptyVariant = 'Day' | 'Week' | 'Minimal';
export interface ScheduledEvent {
    id: number;
    hour: number;
    title: string;
}
export interface ScheduleEmptyProps {
    panelTitle?: string;
    dateLabel?: string;
    title?: string;
    description?: string;
    /** Hours drawn on the rail, 24-hour clock. */
    hours?: number[];
    /** Fixed, not `new Date()` — a server-rendered clock hydrates wrong. */
    nowLabel?: string;
    nowAt?: number;
    createLabel?: string;
    onCreate?: (event: ScheduledEvent) => void;
    variant?: ScheduleEmptyVariant;
    className?: string;
}
export declare function ScheduleEmpty({ panelTitle, dateLabel, title, description, hours, nowLabel, nowAt, createLabel, onCreate, variant, className, }: ScheduleEmptyProps): React.JSX.Element;
