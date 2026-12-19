import * as React from 'react';
import { RADAR_METRICS } from "./chart-kit.js";
export type RadarFillVariant = 'filled' | 'lines';
export type RadarGridType = 'polygon' | 'circle';
export interface SpectrumRadarChartProps {
    className?: string;
    data?: typeof RADAR_METRICS;
    variant?: RadarFillVariant;
    gridType?: RadarGridType;
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
}
export declare function RadarChart({ className, data, variant, gridType, glowing, isLoading, showLegend, }: SpectrumRadarChartProps): React.JSX.Element;
export declare function DefaultRadarChart(props: SpectrumRadarChartProps): React.JSX.Element;
export declare function LinesRadarChart(props: SpectrumRadarChartProps): React.JSX.Element;
export declare function CircleGridRadarChart(props: SpectrumRadarChartProps): React.JSX.Element;
export declare function GlowingRadarChart(props: SpectrumRadarChartProps): React.JSX.Element;
