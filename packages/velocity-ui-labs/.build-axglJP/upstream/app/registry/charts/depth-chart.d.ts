import * as React from 'react';
import { type ChartStatus, type OrderBook } from "./chart-engine.js";
export declare const SOL_BOOK: OrderBook;
export declare const BTC_BOOK: OrderBook;
export interface DepthChartProps {
    className?: string;
    book?: OrderBook;
    symbol?: string;
    name?: string;
    height?: number;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function DepthChart({ className, book, symbol, name, height, status, onRetry, }: DepthChartProps): React.JSX.Element;
export declare function DefaultDepthChart(props: DepthChartProps): React.JSX.Element;
export declare function BitcoinDepthChart(props: DepthChartProps): React.JSX.Element;
