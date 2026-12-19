import * as React from 'react';
import { MONTHLY_TRAFFIC, type StrokeVariant } from "./chart-kit.js";
export type LineCurve = 'monotone' | 'bump' | 'step' | 'linear';
export interface SpectrumLineChartProps {
    className?: string;
    data?: typeof MONTHLY_TRAFFIC;
    curveType?: LineCurve;
    strokeVariant?: StrokeVariant;
    desktopStroke?: StrokeVariant;
    mobileStroke?: StrokeVariant;
    glowing?: boolean;
    gradientStroke?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
    showDots?: boolean;
}
export declare function LineChart({ className, data, curveType, strokeVariant, desktopStroke, mobileStroke, glowing, gradientStroke, isLoading, showLegend, showDots, }: SpectrumLineChartProps): React.JSX.Element;
export declare function DefaultLineChart(props: SpectrumLineChartProps): React.JSX.Element;
export declare function DashedLineChart(props: SpectrumLineChartProps): React.JSX.Element;
export declare function BumpLineChart(props: SpectrumLineChartProps): React.JSX.Element;
export declare function StepLineChart(props: SpectrumLineChartProps): React.JSX.Element;
export declare function GlowingLineChart(props: SpectrumLineChartProps): React.JSX.Element;
export declare function GradientLineChart(props: SpectrumLineChartProps): React.JSX.Element;
