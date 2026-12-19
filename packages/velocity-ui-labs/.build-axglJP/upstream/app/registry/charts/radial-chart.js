// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { Cell, PolarGrid, RadialBar, RadialBarChart as RechartsRadialBarChart, ResponsiveContainer, Tooltip, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { BROWSER_SHARE, CHART_COLORS, ChartFrame, ChartGlowFilter, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartTooltipContent, HOVER_TRANSITION, markOpacity, useChartId, useChartMotion, } from "./chart-kit.js";
export function RadialChart({ className, data = BROWSER_SHARE, variant = 'full', glowing = false, isLoading = false, showLegend = true, }) {
    const id = useChartId('radial');
    const { isAnimationActive, animationDuration } = useChartMotion();
    const [activeName, setActiveName] = React.useState(null);
    const glowId = `${id}-glow`;
    const semi = variant === 'semi';
    const rows = data.map((item, index) => ({
        ...item,
        fill: CHART_COLORS[index % CHART_COLORS.length],
    }));
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? (_jsx(ChartLegend, { items: rows.map((item) => ({ label: item.name, color: item.fill })) })) : null, isLoading ? (_jsx(ChartLoadingBars, { count: 6 })) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsRadialBarChart, { data: rows, innerRadius: "18%", outerRadius: "88%", startAngle: semi ? 180 : 90, endAngle: semi ? 0 : -270, cy: semi ? '64%' : '50%', onMouseLeave: () => setActiveName(null), children: [_jsx("defs", { children: glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null }), _jsx(PolarGrid, { gridType: "circle", radialLines: false, stroke: "currentColor", strokeOpacity: 0.14 }), _jsx(Tooltip, { content: _jsx(ChartTooltipContent, {}) }), _jsx(RadialBar, { dataKey: "value", name: "Share", background: { fill: 'currentColor', fillOpacity: 0.07 }, cornerRadius: 6, isAnimationActive: isAnimationActive, animationDuration: animationDuration, animationEasing: "ease-out", filter: glowing ? `url(#${glowId})` : undefined, children: rows.map((item) => (_jsx(Cell, { fill: item.fill, stroke: "var(--spectrum-chart-surface)", strokeWidth: 1, style: {
                                        opacity: markOpacity(activeName, item.name),
                                        transition: HOVER_TRANSITION,
                                        cursor: 'pointer',
                                    }, onMouseEnter: () => setActiveName(item.name) }, item.name))) })] }) }) }))] }));
}
export function DefaultRadialChart(props) {
    return _jsx(RadialChart, { variant: "full", ...props });
}
export function SemiRadialChart(props) {
    return _jsx(RadialChart, { variant: "semi", ...props });
}
export function GlowingRadialChart(props) {
    return _jsx(RadialChart, { glowing: true, ...props });
}
