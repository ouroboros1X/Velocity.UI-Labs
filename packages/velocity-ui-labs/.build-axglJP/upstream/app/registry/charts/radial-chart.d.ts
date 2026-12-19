import * as React from 'react';
import { BROWSER_SHARE } from "./chart-kit.js";
export type RadialVariant = 'full' | 'semi';
export interface SpectrumRadialChartProps {
    className?: string;
    data?: typeof BROWSER_SHARE;
    variant?: RadialVariant;
    glowing?: boolean;
    isLoading?: boolean;
    showLegend?: boolean;
}
export declare function RadialChart({ className, data, variant, glowing, isLoading, showLegend, }: SpectrumRadialChartProps): React.JSX.Element;
export declare function DefaultRadialChart(props: SpectrumRadialChartProps): React.JSX.Element;
export declare function SemiRadialChart(props: SpectrumRadialChartProps): React.JSX.Element;
export declare function GlowingRadialChart(props: SpectrumRadialChartProps): React.JSX.Element;
