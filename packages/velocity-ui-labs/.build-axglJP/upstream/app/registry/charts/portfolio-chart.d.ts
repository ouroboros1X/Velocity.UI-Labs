import * as React from 'react';
import { type ChartStatus, type MarketRange } from "./chart-engine.js";
export type PortfolioPoint = {
    t: number;
    value: number;
    basis: number;
};
export declare const PORTFOLIO: PortfolioPoint[];
export interface PortfolioChartProps {
    className?: string;
    data?: PortfolioPoint[];
    label?: string;
    ranges?: MarketRange[];
    defaultRange?: string;
    showDrawdown?: boolean;
    height?: number;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function PortfolioChart({ className, data, label, ranges, defaultRange, showDrawdown, height, status, onRetry, }: PortfolioChartProps): React.JSX.Element;
export declare function DefaultPortfolioChart(props: PortfolioChartProps): React.JSX.Element;
export declare function FlatPortfolioChart(props: PortfolioChartProps): React.JSX.Element;
