import * as React from 'react';
import { type ChartStatus } from "./chart-engine.js";
export type Cohort = {
    label: string;
    size: number;
    retention: number[];
};
export declare const COHORTS: Cohort[];
export interface CohortChartProps {
    className?: string;
    data?: Cohort[];
    period?: string;
    label?: string;
    hue?: string;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function CohortChart({ className, data, period, label, hue, status, onRetry, }: CohortChartProps): React.JSX.Element;
export declare function DefaultCohortChart(props: CohortChartProps): React.JSX.Element;
export declare function WeeklyCohortChart(props: CohortChartProps): React.JSX.Element;
