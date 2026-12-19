// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { Area, Bar, CartesianGrid, ComposedChart as RechartsComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { AreaFillDefs, AnimatedDashedStroke, BarFillDefs, ChartActiveDot, ChartFrame, ChartGlowFilter, chartGrid, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartRestingDot, ChartTooltipContent, chartXAxis, chartYAxis, MONTHLY_TRAFFIC, RevealMask, SERIES, areaFillUrl, barFillUrl, createGrowBarShape, HoverIndexProvider, readActiveTooltipIndex, strokeDasharray, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
const BAR_RADIUS = [4, 4, 0, 0];
export function ComposedChart({ className, data = MONTHLY_TRAFFIC, barVariant = 'default', lineStroke = 'solid', lineCurve = 'monotone', glowing = false, isLoading = false, showLegend = true, }) {
    const id = useChartId('composed');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const [activeIndex, setActiveIndex] = React.useState(null);
    const glowId = `${id}-glow`;
    const maskId = `${id}-reveal`;
    const maskStyle = reduce ? undefined : { mask: `url(#${maskId})` };
    const barShape = React.useMemo(() => createGrowBarShape({
        introStartedAt,
        dataLength: data.length,
        reduce,
        radius: BAR_RADIUS,
        stripped: barVariant === 'stripped',
        glowId: glowing ? glowId : undefined,
    }), [introStartedAt, data.length, reduce, barVariant, glowing, glowId]);
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? _jsx(ChartLegend, {}) : null, isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(HoverIndexProvider, { value: activeIndex, children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsComposedChart, { data: data, margin: { top: 8, right: 8, left: 0, bottom: 0 }, onMouseMove: (state) => {
                                const next = readActiveTooltipIndex(state);
                                setActiveIndex((current) => (current === next ? current : next));
                            }, onMouseLeave: () => setActiveIndex(null), children: [_jsxs("defs", { children: [_jsx(BarFillDefs, { id: `${id}-bar`, color: SERIES.desktop.color, variant: barVariant }), _jsx(AreaFillDefs, { id: `${id}-area`, color: SERIES.mobile.color, variant: "gradient" }), glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null, _jsx(RevealMask, { id: maskId, introStartedAt: introStartedAt, reduce: reduce })] }), _jsx(CartesianGrid, { ...chartGrid }), _jsx(XAxis, { ...chartXAxis, dataKey: "month" }), _jsx(YAxis, { ...chartYAxis }), _jsx(Tooltip, { cursor: { fill: 'currentColor', fillOpacity: 0.05 }, content: _jsx(ChartTooltipContent, {}) }), _jsx(Area, { type: "monotone", dataKey: "mobile", name: SERIES.mobile.label, stroke: SERIES.mobile.color, strokeWidth: 1.5, fill: areaFillUrl(`${id}-area`, 'gradient', SERIES.mobile.color), isAnimationActive: false, legendType: "none", tooltipType: "none", style: maskStyle }), _jsx(Bar, { dataKey: "desktop", name: SERIES.desktop.label, fill: barFillUrl(`${id}-bar`, barVariant, SERIES.desktop.color), radius: BAR_RADIUS, maxBarSize: 28, isAnimationActive: false, shape: barShape }), _jsx(Line, { type: lineCurve, dataKey: "mobile", name: `${SERIES.mobile.label} trend`, stroke: SERIES.mobile.color, strokeWidth: 2.25, strokeDasharray: strokeDasharray(lineStroke), dot: (props) => (_jsx(ChartRestingDot, { cx: props.cx, cy: props.cy, color: SERIES.mobile.color, maskId: reduce ? undefined : maskId }, `dot-${props.index}`)), activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: SERIES.mobile.color }, `active-${props.index}`)), isAnimationActive: false, legendType: "none", style: maskStyle, children: lineStroke === 'animated-dashed' ? _jsx(AnimatedDashedStroke, {}) : null })] }) }) }) }))] }));
}
export function DefaultComposedChart(props) {
    return _jsx(ComposedChart, { ...props });
}
export function HatchedComposedChart(props) {
    return _jsx(ComposedChart, { barVariant: "hatched", ...props });
}
export function DuotoneComposedChart(props) {
    return _jsx(ComposedChart, { barVariant: "duotone", ...props });
}
export function DashedComposedChart(props) {
    return _jsx(ComposedChart, { lineStroke: "animated-dashed", ...props });
}
export function GlowingComposedChart(props) {
    return _jsx(ComposedChart, { glowing: true, ...props });
}
