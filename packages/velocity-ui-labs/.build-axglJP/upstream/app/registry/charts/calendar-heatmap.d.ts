import * as React from 'react';
import { type ChartStatus } from "./chart-engine.js";
export type CalendarDay = {
    t: number;
    value: number;
};
export declare const CONTRIBUTIONS: CalendarDay[];
export interface CalendarHeatmapProps {
    className?: string;
    data?: CalendarDay[];
    cell?: number;
    label?: string;
    hue?: string;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function CalendarHeatmap({ className, data, cell, label, hue, status, onRetry, }: CalendarHeatmapProps): React.JSX.Element;
export declare function DefaultCalendarHeatmap(props: CalendarHeatmapProps): React.JSX.Element;
export declare function DeploysCalendarHeatmap(props: CalendarHeatmapProps): React.JSX.Element;
