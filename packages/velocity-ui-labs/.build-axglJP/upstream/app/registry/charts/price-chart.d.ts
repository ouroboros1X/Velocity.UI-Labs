import * as React from 'react';
import { type PricePoint } from "./chart-kit.js";
export interface SpectrumPriceChartProps {
    className?: string;
    data?: PricePoint[];
    symbol?: string;
    name?: string;
    compact?: boolean;
    format?: 'usd' | 'compact' | 'index';
    compare?: {
        label: string;
        data: PricePoint[];
    };
    glowing?: boolean;
    isLoading?: boolean;
}
export declare function PriceChart({ className, data, symbol, name, compact, format, compare, glowing, isLoading, }: SpectrumPriceChartProps): React.JSX.Element;
export declare function DefaultPriceChart(props: SpectrumPriceChartProps): React.JSX.Element;
export declare function StockPriceChart(props: SpectrumPriceChartProps): React.JSX.Element;
export declare function TvlPriceChart(props: SpectrumPriceChartProps): React.JSX.Element;
export declare function ComparePriceChart(props: SpectrumPriceChartProps): React.JSX.Element;
export declare function GlowingPriceChart(props: SpectrumPriceChartProps): React.JSX.Element;
