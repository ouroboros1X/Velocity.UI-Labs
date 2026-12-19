import * as React from 'react';
import { type ChartStatus } from "./chart-engine.js";
export declare const LATENCY_MS: number[];
export declare const ORDER_VALUES: number[];
export type Bin = {
    from: number;
    to: number;
    count: number;
};
export declare function buildBins(samples: number[], target?: number): Bin[];
export declare function percentile(samples: number[], k: number): number;
/**
 * A long-tailed distribution binned to its maximum spends most of the plot on
 * air: 900 latency samples put 97% of the mass in the first fifth and one
 * straggler at the far right. So bin up to `tailCutoff` and fold everything past
 * it into a single overflow bin, drawn detached and labelled with what it holds.
 * Pass `tailCutoff: 100` to bin the full range instead.
 */
export declare function splitTail(samples: number[], cutoffPercentile: number): {
    body: number[];
    tail: number[];
    cutoff: number;
};
export interface HistogramChartProps {
    className?: string;
    data?: number[];
    label?: string;
    format?: (value: number) => string;
    percentiles?: number[];
    /** Percentile past which samples fold into one overflow bin. 100 disables it. */
    tailCutoff?: number;
    bins?: number;
    height?: number;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function HistogramChart({ className, data, label, format, percentiles, tailCutoff, bins: binTarget, height, status, onRetry, }: HistogramChartProps): React.JSX.Element;
export declare function DefaultHistogramChart(props: HistogramChartProps): React.JSX.Element;
export declare function OrderValueHistogram(props: HistogramChartProps): React.JSX.Element;
