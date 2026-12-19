import * as React from 'react';
import { type CandlePoint } from "./chart-kit.js";
export interface SpectrumCandlestickChartProps {
    className?: string;
    data?: CandlePoint[];
    showVolume?: boolean;
    hollowUp?: boolean;
    glowing?: boolean;
    isLoading?: boolean;
}
export declare function CandlestickChart({ className, data, showVolume, hollowUp, glowing, isLoading, }: SpectrumCandlestickChartProps): React.JSX.Element;
export declare function DefaultCandlestickChart(props: SpectrumCandlestickChartProps): React.JSX.Element;
export declare function StockCandlestickChart(props: SpectrumCandlestickChartProps): React.JSX.Element;
export declare function VolumeCandlestickChart(props: SpectrumCandlestickChartProps): React.JSX.Element;
export declare function HollowCandlestickChart(props: SpectrumCandlestickChartProps): React.JSX.Element;
export declare function GlowingCandlestickChart(props: SpectrumCandlestickChartProps): React.JSX.Element;
