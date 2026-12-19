// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Area, AreaChart as RechartsAreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { AreaFillDefs, AnimatedDashedStroke, ChartActiveDot, ChartFrame, ChartGlowFilter, chartGrid, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartTooltipContent, chartXAxis, chartYAxis, MONTHLY_TRAFFIC, RevealMask, SERIES, areaFillUrl, strokeDasharray, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
export function AreaChart({ className, data = MONTHLY_TRAFFIC, variant = 'gradient', desktopVariant, mobileVariant, curveType = 'monotone', stackType = 'none', strokeVariant = 'solid', glowing = false, isLoading = false, showLegend = true, }) {
    const id = useChartId('area');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const desktopFill = desktopVariant ?? variant;
    const mobileFill = mobileVariant ?? variant;
    const stacked = stackType !== 'none';
    const glowId = `${id}-glow`;
    const maskId = `${id}-reveal`;
    const maskStyle = reduce ? undefined : { mask: `url(#${maskId})` };
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? _jsx(ChartLegend, {}) : null, isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsAreaChart, { data: data, stackOffset: stackType === 'expanded' ? 'expand' : undefined, margin: { top: 8, right: 8, left: 0, bottom: 0 }, children: [_jsxs("defs", { children: [_jsx(AreaFillDefs, { id: `${id}-desktop`, color: SERIES.desktop.color, variant: desktopFill }), _jsx(AreaFillDefs, { id: `${id}-mobile`, color: SERIES.mobile.color, variant: mobileFill }), glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null, _jsx(RevealMask, { id: maskId, introStartedAt: introStartedAt, reduce: reduce })] }), _jsx(CartesianGrid, { ...chartGrid }), _jsx(XAxis, { ...chartXAxis, dataKey: "month" }), _jsx(YAxis, { ...chartYAxis, hide: stackType === 'expanded' }), _jsx(Tooltip, { cursor: { stroke: 'currentColor', strokeOpacity: 0.22, strokeDasharray: '4 4' }, content: _jsx(ChartTooltipContent, {}) }), _jsx(Area, { type: curveType, dataKey: "desktop", name: SERIES.desktop.label, stroke: SERIES.desktop.color, strokeWidth: 2, strokeDasharray: strokeDasharray(strokeVariant), fill: areaFillUrl(`${id}-desktop`, desktopFill, SERIES.desktop.color), fillOpacity: desktopFill === 'solid' ? 0.28 : 1, stackId: stacked ? 'traffic' : undefined, isAnimationActive: false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: SERIES.desktop.color })), filter: glowing ? `url(#${glowId})` : undefined, style: maskStyle, children: strokeVariant === 'animated-dashed' ? _jsx(AnimatedDashedStroke, {}) : null }), _jsx(Area, { type: curveType, dataKey: "mobile", name: SERIES.mobile.label, stroke: SERIES.mobile.color, strokeWidth: 2, strokeDasharray: strokeDasharray(strokeVariant), fill: areaFillUrl(`${id}-mobile`, mobileFill, SERIES.mobile.color), fillOpacity: mobileFill === 'solid' ? 0.28 : 1, stackId: stacked ? 'traffic' : undefined, isAnimationActive: false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: SERIES.mobile.color })), style: maskStyle, children: strokeVariant === 'animated-dashed' ? _jsx(AnimatedDashedStroke, {}) : null })] }) }) }))] }));
}
export function DefaultAreaChart(props) {
    return _jsx(AreaChart, { variant: "gradient", ...props });
}
export function HatchedAreaChart(props) {
    return _jsx(AreaChart, { variant: "hatched", ...props });
}
export function DottedAreaChart(props) {
    return _jsx(AreaChart, { variant: "dotted", ...props });
}
export function SolidAreaChart(props) {
    return _jsx(AreaChart, { variant: "solid", ...props });
}
export function StackedAreaChart(props) {
    return _jsx(AreaChart, { stackType: "stacked", ...props });
}
export function BumpAreaChart(props) {
    return _jsx(AreaChart, { curveType: "bump", ...props });
}
export function DashedAreaChart(props) {
    return _jsx(AreaChart, { strokeVariant: "animated-dashed", ...props });
}
