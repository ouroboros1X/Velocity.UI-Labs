// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart as RechartsRadarChart, ResponsiveContainer, Tooltip, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { ChartFrame, ChartGlowFilter, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartTooltipContent, HOVER_TRANSITION, RADAR_METRICS, SERIES, axisTick, markOpacity, useChartId, useChartMotion, } from "./chart-kit.js";
export function RadarChart({ className, data = RADAR_METRICS, variant = 'filled', gridType = 'polygon', glowing = false, isLoading = false, showLegend = true, }) {
    const id = useChartId('radar');
    const { isAnimationActive, animationDuration } = useChartMotion();
    const [activeKey, setActiveKey] = React.useState(null);
    const glowId = `${id}-glow`;
    const filled = variant === 'filled';
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? _jsx(ChartLegend, {}) : null, isLoading ? (_jsx(ChartLoadingBars, { count: 8 })) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsRadarChart, { data: data, cx: "50%", cy: "50%", outerRadius: "72%", onMouseLeave: () => setActiveKey(null), children: [_jsx("defs", { children: glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null }), _jsx(PolarGrid, { gridType: gridType, stroke: "currentColor", strokeOpacity: 0.18 }), _jsx(PolarAngleAxis, { dataKey: "metric", tick: axisTick }), _jsx(PolarRadiusAxis, { tick: false, axisLine: false }), _jsx(Tooltip, { content: _jsx(ChartTooltipContent, {}) }), _jsx(Radar, { dataKey: "desktop", name: SERIES.desktop.label, stroke: SERIES.desktop.color, fill: SERIES.desktop.color, fillOpacity: filled ? 0.22 : 0, strokeWidth: 2, isAnimationActive: isAnimationActive, animationDuration: animationDuration, animationEasing: "ease-out", filter: glowing ? `url(#${glowId})` : undefined, style: {
                                    opacity: markOpacity(activeKey, 'desktop'),
                                    transition: HOVER_TRANSITION,
                                    cursor: 'pointer',
                                }, onMouseEnter: () => setActiveKey('desktop') }), _jsx(Radar, { dataKey: "mobile", name: SERIES.mobile.label, stroke: SERIES.mobile.color, fill: SERIES.mobile.color, fillOpacity: filled ? 0.16 : 0, strokeWidth: 2, isAnimationActive: isAnimationActive, animationDuration: animationDuration, animationEasing: "ease-out", style: {
                                    opacity: markOpacity(activeKey, 'mobile'),
                                    transition: HOVER_TRANSITION,
                                    cursor: 'pointer',
                                }, onMouseEnter: () => setActiveKey('mobile') })] }) }) }))] }));
}
export function DefaultRadarChart(props) {
    return _jsx(RadarChart, { variant: "filled", ...props });
}
export function LinesRadarChart(props) {
    return _jsx(RadarChart, { variant: "lines", ...props });
}
export function CircleGridRadarChart(props) {
    return _jsx(RadarChart, { gridType: "circle", ...props });
}
export function GlowingRadarChart(props) {
    return _jsx(RadarChart, { glowing: true, ...props });
}
