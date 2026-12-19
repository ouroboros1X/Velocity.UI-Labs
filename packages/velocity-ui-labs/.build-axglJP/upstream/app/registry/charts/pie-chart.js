// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { BROWSER_SHARE, CHART_COLORS, ChartFrame, ChartGlowFilter, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartTooltipContent, HOVER_TRANSITION, markOpacity, useChartId, useChartMotion, } from "./chart-kit.js";
export function PieChart({ className, data = BROWSER_SHARE, innerRadius = 0, paddingAngle = 2, cornerRadius = 6, showLabels = false, glowing = false, isLoading = false, showLegend = true, }) {
    const id = useChartId('pie');
    const { isAnimationActive, animationDuration } = useChartMotion();
    const [activeName, setActiveName] = React.useState(null);
    const glowId = `${id}-glow`;
    const rows = data.map((item, index) => ({
        ...item,
        fill: CHART_COLORS[index % CHART_COLORS.length],
    }));
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? (_jsx(ChartLegend, { items: rows.map((item) => ({ label: item.name, color: item.fill })) })) : null, isLoading ? (_jsx(ChartLoadingBars, { count: 6 })) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsPieChart, { children: [_jsx("defs", { children: glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null }), _jsx(Tooltip, { content: _jsx(ChartTooltipContent, {}) }), _jsx(Pie, { data: rows, dataKey: "value", nameKey: "name", innerRadius: innerRadius, outerRadius: "78%", paddingAngle: paddingAngle, cornerRadius: cornerRadius, isAnimationActive: isAnimationActive, animationDuration: animationDuration, animationEasing: "ease-out", label: showLabels
                                    ? ({ name, percent }) => `${name} ${Math.round((percent ?? 0) * 100)}%`
                                    : false, labelLine: showLabels, filter: glowing ? `url(#${glowId})` : undefined, onMouseLeave: () => setActiveName(null), children: rows.map((item) => (_jsx(Cell, { fill: item.fill, stroke: "var(--spectrum-chart-surface)", strokeWidth: 1.5, style: {
                                        opacity: markOpacity(activeName, item.name),
                                        transition: HOVER_TRANSITION,
                                        cursor: 'pointer',
                                    }, onMouseEnter: () => setActiveName(item.name) }, item.name))) })] }) }) }))] }));
}
export function DefaultPieChart(props) {
    return _jsx(PieChart, { ...props });
}
export function DonutPieChart(props) {
    return _jsx(PieChart, { innerRadius: 62, ...props });
}
export function PaddedPieChart(props) {
    return _jsx(PieChart, { innerRadius: 58, paddingAngle: 6, cornerRadius: 10, ...props });
}
export function LabeledPieChart(props) {
    return _jsx(PieChart, { innerRadius: 54, showLabels: true, ...props });
}
export function GlowingPieChart(props) {
    return _jsx(PieChart, { innerRadius: 62, glowing: true, ...props });
}
