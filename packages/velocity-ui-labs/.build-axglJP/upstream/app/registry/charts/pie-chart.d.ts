import * as React from 'react';
import { BROWSER_SHARE } from "./chart-kit.js";
export interface SpectrumPieChartProps {
    className?: string;
    data?: typeof BROWSER_SHARE;
    innerRadius?: number;
    paddingAngle?: number;
    cornerRadius?: number;
    showLabels?: boolean;
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
}
export declare function PieChart({ className, data, innerRadius, paddingAngle, cornerRadius, showLabels, glowing, isLoading, showLegend, }: SpectrumPieChartProps): React.JSX.Element;
export declare function DefaultPieChart(props: SpectrumPieChartProps): React.JSX.Element;
export declare function DonutPieChart(props: SpectrumPieChartProps): React.JSX.Element;
export declare function PaddedPieChart(props: SpectrumPieChartProps): React.JSX.Element;
export declare function LabeledPieChart(props: SpectrumPieChartProps): React.JSX.Element;
export declare function GlowingPieChart(props: SpectrumPieChartProps): React.JSX.Element;
