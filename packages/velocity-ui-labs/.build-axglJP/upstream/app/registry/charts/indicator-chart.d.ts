import * as React from 'react';
import { type ChartStatus, type Candle, type MarketRange } from "./chart-engine.js";
export declare function rsi(closes: number[], period?: number): (number | null)[];
export declare function macd(closes: number[], fast?: number, slow?: number, signalPeriod?: number): {
    line: number[];
    signal: number[];
    histogram: number[];
};
export interface IndicatorChartProps {
    className?: string;
    data?: Candle[];
    symbol?: string;
    name?: string;
    ranges?: MarketRange[];
    defaultRange?: string;
    height?: number;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function IndicatorChart({ className, data, symbol, name, ranges, defaultRange, height, status, onRetry, }: IndicatorChartProps): React.JSX.Element;
export declare function DefaultIndicatorChart(props: IndicatorChartProps): React.JSX.Element;
export declare function StockIndicatorChart(props: IndicatorChartProps): React.JSX.Element;
