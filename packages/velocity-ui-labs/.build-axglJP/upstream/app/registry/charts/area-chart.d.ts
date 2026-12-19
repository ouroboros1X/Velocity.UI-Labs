import * as React from 'react';
import { type AreaFillVariant, MONTHLY_TRAFFIC, type StrokeVariant } from "./chart-kit.js";
export type { AreaFillVariant };
export type AreaCurve = 'monotone' | 'bump' | 'step' | 'linear';
export type AreaStackType = 'none' | 'stacked' | 'expanded';
export interface SpectrumAreaChartProps {
    className?: string;
    data?: typeof MONTHLY_TRAFFIC;
    variant?: AreaFillVariant;
    desktopVariant?: AreaFillVariant;
    mobileVariant?: AreaFillVariant;
    curveType?: AreaCurve;
    stackType?: AreaStackType;
    strokeVariant?: StrokeVariant;
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
}
export declare function AreaChart({ className, data, variant, desktopVariant, mobileVariant, curveType, stackType, strokeVariant, glowing, isLoading, showLegend, }: SpectrumAreaChartProps): React.JSX.Element;
export declare function DefaultAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function HatchedAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function DottedAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function SolidAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function StackedAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function BumpAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
export declare function DashedAreaChart(props: SpectrumAreaChartProps): React.JSX.Element;
