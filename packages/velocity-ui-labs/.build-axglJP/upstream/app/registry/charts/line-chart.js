// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CartesianGrid, Line, LineChart as RechartsLineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { AnimatedDashedStroke, ChartActiveDot, ChartFrame, ChartGlowFilter, chartGrid, ChartLegend, ChartLoadingBars, ChartPlotSurface, ChartRestingDot, ChartTooltipContent, chartXAxis, chartYAxis, MONTHLY_TRAFFIC, RevealMask, SERIES, strokeDasharray, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
export function LineChart({ className, data = MONTHLY_TRAFFIC, curveType = 'monotone', strokeVariant = 'solid', desktopStroke, mobileStroke, glowing = false, gradientStroke = false, isLoading = false, showLegend = true, showDots = true, }) {
    const id = useChartId('line');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const glowId = `${id}-glow`;
    const maskId = `${id}-reveal`;
    const desktopKind = desktopStroke ?? strokeVariant;
    const mobileKind = mobileStroke ?? strokeVariant;
    const desktopColor = gradientStroke ? `url(#${id}-desktop-stroke)` : SERIES.desktop.color;
    const mobileColor = gradientStroke ? `url(#${id}-mobile-stroke)` : SERIES.mobile.color;
    const maskStyle = reduce ? undefined : { mask: `url(#${maskId})` };
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [showLegend ? _jsx(ChartLegend, {}) : null, isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(RechartsLineChart, { data: data, margin: { top: 8, right: 8, left: 0, bottom: 0 }, children: [_jsxs("defs", { children: [gradientStroke ? (_jsxs(_Fragment, { children: [_jsxs("linearGradient", { id: `${id}-desktop-stroke`, x1: "0", y1: "0", x2: "1", y2: "0", children: [_jsx("stop", { offset: "0%", stopColor: SERIES.desktop.color }), _jsx("stop", { offset: "100%", stopColor: SERIES.mobile.color })] }), _jsxs("linearGradient", { id: `${id}-mobile-stroke`, x1: "0", y1: "0", x2: "1", y2: "0", children: [_jsx("stop", { offset: "0%", stopColor: SERIES.mobile.color }), _jsx("stop", { offset: "100%", stopColor: SERIES.desktop.color })] })] })) : null, glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null, _jsx(RevealMask, { id: maskId, introStartedAt: introStartedAt, reduce: reduce })] }), _jsx(CartesianGrid, { ...chartGrid }), _jsx(XAxis, { ...chartXAxis, dataKey: "month" }), _jsx(YAxis, { ...chartYAxis }), _jsx(Tooltip, { cursor: { stroke: 'currentColor', strokeOpacity: 0.22, strokeDasharray: '4 4' }, content: _jsx(ChartTooltipContent, {}) }), _jsx(Line, { type: curveType, dataKey: "desktop", name: SERIES.desktop.label, stroke: desktopColor, strokeWidth: 2.25, strokeDasharray: strokeDasharray(desktopKind), dot: showDots
                                    ? (props) => (_jsx(ChartRestingDot, { cx: props.cx, cy: props.cy, color: SERIES.desktop.color, maskId: reduce ? undefined : maskId }, `dot-${props.index}`))
                                    : false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: SERIES.desktop.color }, `active-${props.index}`)), isAnimationActive: false, filter: glowing ? `url(#${glowId})` : undefined, style: maskStyle, children: desktopKind === 'animated-dashed' ? _jsx(AnimatedDashedStroke, {}) : null }), _jsx(Line, { type: curveType, dataKey: "mobile", name: SERIES.mobile.label, stroke: mobileColor, strokeWidth: 2.25, strokeDasharray: strokeDasharray(mobileKind), dot: showDots
                                    ? (props) => (_jsx(ChartRestingDot, { cx: props.cx, cy: props.cy, color: SERIES.mobile.color, maskId: reduce ? undefined : maskId }, `dot-${props.index}`))
                                    : false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: SERIES.mobile.color }, `active-${props.index}`)), isAnimationActive: false, style: maskStyle, children: mobileKind === 'animated-dashed' ? _jsx(AnimatedDashedStroke, {}) : null })] }) }) }))] }));
}
export function DefaultLineChart(props) {
    return _jsx(LineChart, { ...props });
}
export function DashedLineChart(props) {
    return _jsx(LineChart, { strokeVariant: "animated-dashed", ...props });
}
export function BumpLineChart(props) {
    return _jsx(LineChart, { curveType: "bump", ...props });
}
export function StepLineChart(props) {
    return _jsx(LineChart, { curveType: "step", ...props });
}
export function GlowingLineChart(props) {
    return _jsx(LineChart, { glowing: true, ...props });
}
export function GradientLineChart(props) {
    return _jsx(LineChart, { gradientStroke: true, ...props });
}
