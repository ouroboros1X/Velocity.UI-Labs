import * as React from 'react';
import { type BarFillVariant, MONTHLY_TRAFFIC } from "./chart-kit.js";
export type { BarFillVariant };
export type BarStackType = 'none' | 'stacked' | 'percent';
export type BarLayout = 'vertical' | 'horizontal';
export interface SpectrumBarChartProps {
    className?: string;
    data?: typeof MONTHLY_TRAFFIC;
    variant?: BarFillVariant;
    desktopVariant?: BarFillVariant;
    mobileVariant?: BarFillVariant;
    stackType?: BarStackType;
    layout?: BarLayout;
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
    showGrid?: boolean;
}
export declare function BarChart({ className, data, variant, desktopVariant, mobileVariant, stackType, layout, glowing, isLoading, showLegend, showGrid, }: SpectrumBarChartProps): React.JSX.Element;
export declare function DefaultBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function HatchedBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function DuotoneBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function DuotoneReverseBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function GradientBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function StrippedBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function StackedBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function PercentBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function HorizontalBarChart(props: SpectrumBarChartProps): React.JSX.Element;
export declare function GlowingBarChart(props: SpectrumBarChartProps): React.JSX.Element;
