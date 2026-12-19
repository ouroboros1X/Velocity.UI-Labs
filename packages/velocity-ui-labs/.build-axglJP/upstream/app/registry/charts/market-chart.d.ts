import * as React from 'react';
import { type ChartStatus, type Candle, type MarketRange } from "./chart-engine.js";
export interface MarketChartProps {
    className?: string;
    data?: Candle[];
    symbol?: string;
    name?: string;
    variant?: 'candles' | 'area';
    showVolume?: boolean;
    hollowUp?: boolean;
    ranges?: MarketRange[];
    defaultRange?: string;
    showRangeSelector?: boolean;
    live?: boolean;
    height?: number;
    compactPrice?: boolean;
    status?: ChartStatus;
    onRetry?: () => void;
}
export declare function MarketChart({ className, data, symbol, name, variant, showVolume, hollowUp, ranges, defaultRange, showRangeSelector, live, height, compactPrice, status, onRetry, }: MarketChartProps): React.JSX.Element;
export declare function DefaultMarketChart(props: MarketChartProps): React.JSX.Element;
export declare function StockMarketChart(props: MarketChartProps): React.JSX.Element;
export declare function BitcoinMarketChart(props: MarketChartProps): React.JSX.Element;
export declare function AreaMarketChart(props: MarketChartProps): React.JSX.Element;
export declare function LiveMarketChart(props: MarketChartProps): React.JSX.Element;
export declare function CompactMarketChart(props: MarketChartProps): React.JSX.Element;
