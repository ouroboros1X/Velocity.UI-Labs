import * as React from 'react';
import { type BarFillVariant, MONTHLY_TRAFFIC, type StrokeVariant } from "./chart-kit.js";
export interface SpectrumComposedChartProps {
    className?: string;
    data?: typeof MONTHLY_TRAFFIC;
    barVariant?: BarFillVariant;
    lineStroke?: StrokeVariant;
    lineCurve?: 'monotone' | 'bump' | 'step';
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
}
export declare function ComposedChart({ className, data, barVariant, lineStroke, lineCurve, glowing, isLoading, showLegend, }: SpectrumComposedChartProps): React.JSX.Element;
export declare function DefaultComposedChart(props: SpectrumComposedChartProps): React.JSX.Element;
export declare function HatchedComposedChart(props: SpectrumComposedChartProps): React.JSX.Element;
export declare function DuotoneComposedChart(props: SpectrumComposedChartProps): React.JSX.Element;
export declare function DashedComposedChart(props: SpectrumComposedChartProps): React.JSX.Element;
export declare function GlowingComposedChart(props: SpectrumComposedChartProps): React.JSX.Element;
