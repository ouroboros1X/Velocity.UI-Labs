// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { Bar, BarChart as RechartsBarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { BarFillDefs, ChartFrame, ChartGlowFilter, chartGrid, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartTooltipContent, chartXAxis, chartYAxis, MONTHLY_TRAFFIC, SERIES, barFillUrl, createGrowBarShape, HoverIndexProvider, readActiveTooltipIndex, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
const VERTICAL_RADIUS = [4, 4, 0, 0];
const HORIZONTAL_RADIUS = [0, 4, 4, 0];
export function BarChart({ className, data = MONTHLY_TRAFFIC, variant = 'default', desktopVariant, mobileVariant, stackType = 'none', layout = 'vertical', glowing = false, isLoading = false, showLegend = true, showGrid = true, }) {
    const id = useChartId('bar');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const [activeIndex, setActiveIndex] = React.useState(null);
    const desktopFill = desktopVariant ?? variant;
    const mobileFill = mobileVariant ?? variant;
    const stacked = stackType !== 'none';
    const horizontal = layout === 'horizontal';
    const categoryKey = 'month';
    const glowId = `${id}-glow`;
    const radius = horizontal ? HORIZONTAL_RADIUS : VERTICAL_RADIUS;
    const desktopShape = React.useMemo(() => createGrowBarShape({
        horizontal,
        introStartedAt,
        dataLength: data.length,
        reduce,
        radius,
        stripped: desktopFill === 'stripped',
        glowId: glowing ? glowId : undefined,
    }), [horizontal, introStartedAt, data.length, reduce, radius, desktopFill, glowing, glowId]);
    const mobileShape = React.useMemo(() => createGrowBarShape({
        horizontal,
        introStartedAt,
        dataLength: data.length,
        reduce,
        radius,
        stripped: mobileFill === 'stripped',
    }), [horizontal, introStartedAt, data.length, reduce, radius, mobileFill]);
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? _jsx(ChartLegend, {}) : null, isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(HoverIndexProvider, { value: activeIndex, children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsBarChart, { data: data, layout: horizontal ? 'vertical' : 'horizontal', stackOffset: stackType === 'percent' ? 'expand' : undefined, margin: { top: 8, right: 8, left: 0, bottom: 0 }, barCategoryGap: "18%", barGap: 4, onMouseMove: (state) => {
                                const next = readActiveTooltipIndex(state);
                                setActiveIndex((current) => (current === next ? current : next));
                            }, onMouseLeave: () => setActiveIndex(null), children: [_jsxs("defs", { children: [_jsx(BarFillDefs, { id: `${id}-desktop`, color: SERIES.desktop.color, variant: desktopFill }), _jsx(BarFillDefs, { id: `${id}-mobile`, color: SERIES.mobile.color, variant: mobileFill }), glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null] }), showGrid ? (_jsx(CartesianGrid, { ...chartGrid, horizontal: !horizontal, vertical: horizontal })) : null, _jsx(XAxis, { ...chartXAxis, ...(horizontal
                                        ? { type: 'number', hide: stackType === 'percent' }
                                        : { dataKey: categoryKey }) }), _jsx(YAxis, { ...chartYAxis, ...(horizontal
                                        ? { dataKey: categoryKey, type: 'category', width: 44 }
                                        : { hide: stackType === 'percent' }) }), _jsx(Tooltip, { cursor: { fill: 'currentColor', fillOpacity: 0.05 }, content: _jsx(ChartTooltipContent, {}) }), _jsx(Bar, { dataKey: "desktop", name: SERIES.desktop.label, fill: barFillUrl(`${id}-desktop`, desktopFill, SERIES.desktop.color), radius: radius, stackId: stacked ? 'traffic' : undefined, isAnimationActive: false, shape: desktopShape, maxBarSize: 36 }), _jsx(Bar, { dataKey: "mobile", name: SERIES.mobile.label, fill: barFillUrl(`${id}-mobile`, mobileFill, SERIES.mobile.color), radius: radius, stackId: stacked ? 'traffic' : undefined, isAnimationActive: false, shape: mobileShape, maxBarSize: 36 })] }) }) }) }))] }));
}
export function DefaultBarChart(props) {
    return _jsx(BarChart, { variant: "default", ...props });
}
export function HatchedBarChart(props) {
    return _jsx(BarChart, { variant: "hatched", ...props });
}
export function DuotoneBarChart(props) {
    return _jsx(BarChart, { variant: "duotone", ...props });
}
export function DuotoneReverseBarChart(props) {
    return _jsx(BarChart, { variant: "duotone-reverse", ...props });
}
export function GradientBarChart(props) {
    return _jsx(BarChart, { variant: "gradient", ...props });
}
export function StrippedBarChart(props) {
    return _jsx(BarChart, { variant: "stripped", ...props });
}
export function StackedBarChart(props) {
    return _jsx(BarChart, { stackType: "stacked", ...props });
}
export function PercentBarChart(props) {
    return _jsx(BarChart, { stackType: "percent", ...props });
}
export function HorizontalBarChart(props) {
    return _jsx(BarChart, { layout: "horizontal", ...props });
}
export function GlowingBarChart(props) {
    return _jsx(BarChart, { glowing: true, ...props });
}
