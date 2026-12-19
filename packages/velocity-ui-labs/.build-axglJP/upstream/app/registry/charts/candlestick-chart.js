// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { motion } from 'framer-motion';
import { Bar, CartesianGrid, ComposedChart, Customized, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { BAR_GROW, BAR_STAGGER, AAPL_CANDLES, ChartFrame, ChartGlowFilter, chartGrid, ChartLoadingBars, ChartPlotSurface, chartXAxis, chartYAxis, EASE_OUT, HOVER_OPACITY, HOVER_TRANSITION, HoverIndexProvider, RevealMask, SOL_CANDLES, formatPct, formatUsd, readActiveTooltipIndex, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
function firstAxis(map) {
    if (!map)
        return null;
    return Object.values(map)[0] ?? null;
}
function priceAxis(map) {
    if (!map)
        return null;
    const axes = Object.values(map);
    return axes.find((axis) => axis.yAxisId !== 'volume') ?? axes[0] ?? null;
}
function CandleLayer({ xAxisMap, yAxisMap, offset, data = [], hollowUp = false, glowing = false, glowId, introStartedAt, reduce, maskId, activeIndex, }) {
    const xAxis = firstAxis(xAxisMap);
    const yAxis = priceAxis(yAxisMap);
    const xScale = xAxis?.scale;
    const yScale = yAxis?.scale;
    if (!xScale || !yScale || !offset)
        return null;
    const band = typeof xScale.bandwidth === 'function'
        ? xScale.bandwidth()
        : offset.width / Math.max(data.length, 1);
    const bodyW = Math.max(3, band * 0.58);
    return (_jsx("g", { mask: maskId ? `url(#${maskId})` : undefined, filter: glowing && glowId ? `url(#${glowId})` : undefined, children: data.map((row, index) => {
            const x = xScale(row.date);
            if (!Number.isFinite(x))
                return null;
            const cx = x + band / 2;
            const yHigh = yScale(row.high);
            const yLow = yScale(row.low);
            const yOpen = yScale(row.open);
            const yClose = yScale(row.close);
            if (![yHigh, yLow, yOpen, yClose].every(Number.isFinite))
                return null;
            const up = row.close >= row.open;
            const color = up ? 'var(--spectrum-chart-up)' : 'var(--spectrum-chart-down)';
            const bodyTop = Math.min(yOpen, yClose);
            const bodyH = Math.max(1, Math.abs(yClose - yOpen));
            const dimmed = activeIndex != null && activeIndex !== index;
            // eslint-disable-next-line react-hooks/purity -- one-shot intro is anchored to mount time
            const elapsed = Date.now() - introStartedAt;
            const startMs = index * BAR_STAGGER * 1000;
            const durationMs = BAR_GROW * 1000;
            const done = reduce || elapsed >= startMs + durationMs;
            const from = elapsed <= startMs ? 0 : Math.min(1, (elapsed - startMs) / durationMs);
            const candle = (_jsxs("g", { style: {
                    opacity: dimmed ? HOVER_OPACITY : 1,
                    transition: HOVER_TRANSITION,
                }, children: [_jsx("line", { x1: cx, x2: cx, y1: yHigh, y2: yLow, stroke: color, strokeWidth: 1.25 }), _jsx("rect", { x: cx - bodyW / 2, y: bodyTop, width: bodyW, height: bodyH, rx: 1, fill: hollowUp && up ? 'var(--spectrum-chart-surface)' : color, stroke: color, strokeWidth: hollowUp && up ? 1.25 : 0 })] }));
            if (done) {
                return _jsx("g", { children: candle }, row.date);
            }
            return (_jsx(motion.g, { initial: { transform: `scaleY(${from})` }, animate: { transform: 'scaleY(1)' }, transition: {
                    duration: (startMs + durationMs - Math.max(elapsed, startMs)) / 1000,
                    ease: EASE_OUT,
                    delay: Math.max(0, startMs - elapsed) / 1000,
                }, style: { transformOrigin: `${cx}px ${yLow}px` }, children: candle }, row.date));
        }) }));
}
function CandleTooltip({ active, payload, label, }) {
    if (!active || !payload?.length) {
        return _jsx("span", { className: "invisible block h-10 w-28", "aria-hidden": true });
    }
    const row = payload[0]?.payload;
    if (!row)
        return null;
    const delta = ((row.close - row.open) / row.open) * 100;
    return (_jsxs(motion.div, { initial: { opacity: 0, transform: 'scale(0.97)' }, animate: { opacity: 1, transform: 'scale(1)' }, transition: { duration: 0.16, ease: EASE_OUT }, className: "min-w-[8.5rem] rounded-lg border border-neutral-200/70 bg-white/75 px-3 py-2 text-xs shadow-xl backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/70", children: [_jsx("p", { className: "mb-1.5 font-medium text-neutral-900 dark:text-neutral-100", children: String(label) }), _jsxs("div", { className: "grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono tabular-nums text-neutral-900 dark:text-neutral-100", children: [_jsx("span", { className: "text-neutral-500", children: "O" }), _jsx("span", { className: "text-right", children: formatUsd(row.open) }), _jsx("span", { className: "text-neutral-500", children: "H" }), _jsx("span", { className: "text-right", children: formatUsd(row.high) }), _jsx("span", { className: "text-neutral-500", children: "L" }), _jsx("span", { className: "text-right", children: formatUsd(row.low) }), _jsx("span", { className: "text-neutral-500", children: "C" }), _jsxs("span", { className: "text-right", children: [formatUsd(row.close), " ", _jsx("span", { className: "text-neutral-500", children: formatPct(delta) })] }), _jsx("span", { className: "text-neutral-500", children: "Vol" }), _jsx("span", { className: "text-right", children: formatUsd(row.volume, true) })] })] }));
}
export function CandlestickChart({ className, data = SOL_CANDLES, showVolume = false, hollowUp = false, glowing = false, isLoading = false, }) {
    const id = useChartId('candle');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const [activeIndex, setActiveIndex] = React.useState(null);
    const maskId = `${id}-reveal`;
    const maxVolume = Math.max(...data.map((row) => row.volume), 1);
    const glowId = `${id}-glow`;
    const layer = React.useCallback((props) => (_jsx(CandleLayer, { ...props, data: data, hollowUp: hollowUp, glowing: glowing, glowId: glowId, introStartedAt: introStartedAt, reduce: reduce, maskId: reduce ? undefined : maskId, activeIndex: activeIndex })), [data, hollowUp, glowing, glowId, introStartedAt, reduce, maskId, activeIndex]);
    return (_jsx(ChartFrame, { className: cn('flex flex-col', className), children: isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(HoverIndexProvider, { value: activeIndex, children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(ComposedChart, { data: data, margin: { top: 8, right: 8, left: 0, bottom: 0 }, onMouseMove: (state) => {
                            const next = readActiveTooltipIndex(state);
                            setActiveIndex((current) => (current === next ? current : next));
                        }, onMouseLeave: () => setActiveIndex(null), children: [_jsxs("defs", { children: [_jsx(RevealMask, { id: maskId, introStartedAt: introStartedAt, reduce: reduce }), glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null] }), _jsx(CartesianGrid, { ...chartGrid }), _jsx(XAxis, { ...chartXAxis, dataKey: "date" }), _jsx(YAxis, { ...chartYAxis, domain: ['dataMin', 'dataMax'], tickFormatter: (value) => formatUsd(value, true), width: 48 }), showVolume ? (_jsx(YAxis, { ...chartYAxis, yAxisId: "volume", orientation: "right", hide: true, domain: [0, maxVolume * 4] })) : null, _jsx(Tooltip, { cursor: { stroke: 'currentColor', strokeOpacity: 0.2, strokeDasharray: '4 4' }, content: _jsx(CandleTooltip, {}) }), _jsx(Line, { dataKey: "high", stroke: "none", dot: false, activeDot: false, legendType: "none", tooltipType: "none", isAnimationActive: false }), _jsx(Line, { dataKey: "low", stroke: "none", dot: false, activeDot: false, legendType: "none", tooltipType: "none", isAnimationActive: false }), showVolume ? (_jsx(Bar, { yAxisId: "volume", dataKey: "volume", name: "Volume", fill: "var(--spectrum-chart-3)", fillOpacity: 0.28, radius: [2, 2, 0, 0], isAnimationActive: !reduce, animationDuration: 220, animationEasing: "ease-out", maxBarSize: 18 })) : null, _jsx(Customized, { component: layer })] }) }) }) })) }));
}
export function DefaultCandlestickChart(props) {
    return _jsx(CandlestickChart, { ...props });
}
export function StockCandlestickChart(props) {
    return _jsx(CandlestickChart, { data: AAPL_CANDLES, ...props });
}
export function VolumeCandlestickChart(props) {
    return _jsx(CandlestickChart, { showVolume: true, ...props });
}
export function HollowCandlestickChart(props) {
    return _jsx(CandlestickChart, { hollowUp: true, ...props });
}
export function GlowingCandlestickChart(props) {
    return _jsx(CandlestickChart, { glowing: true, ...props });
}
