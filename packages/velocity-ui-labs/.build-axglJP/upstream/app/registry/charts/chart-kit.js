// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Rectangle } from 'recharts';
import { cn } from "../../../lib/utils.js";
export const MONTHLY_TRAFFIC = [
    { month: 'Jan', desktop: 186, mobile: 80 },
    { month: 'Feb', desktop: 305, mobile: 200 },
    { month: 'Mar', desktop: 237, mobile: 120 },
    { month: 'Apr', desktop: 273, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'Jun', desktop: 314, mobile: 140 },
    { month: 'Jul', desktop: 280, mobile: 180 },
    { month: 'Aug', desktop: 198, mobile: 110 },
    { month: 'Sep', desktop: 249, mobile: 160 },
    { month: 'Oct', desktop: 331, mobile: 210 },
    { month: 'Nov', desktop: 256, mobile: 170 },
    { month: 'Dec', desktop: 294, mobile: 200 },
];
export const BROWSER_SHARE = [
    { name: 'Chrome', value: 275 },
    { name: 'Safari', value: 200 },
    { name: 'Firefox', value: 187 },
    { name: 'Edge', value: 173 },
    { name: 'Other', value: 90 },
];
export const RADAR_METRICS = [
    { metric: 'Speed', desktop: 186, mobile: 80 },
    { metric: 'Reliability', desktop: 305, mobile: 200 },
    { metric: 'Usability', desktop: 237, mobile: 120 },
    { metric: 'Security', desktop: 273, mobile: 190 },
    { metric: 'Scale', desktop: 209, mobile: 130 },
    { metric: 'Cost', desktop: 214, mobile: 140 },
];
export const SOL_CANDLES = [
    { date: 'Jul 1', open: 128.4, high: 132.1, low: 126.8, close: 131.2, volume: 38_400_000 },
    { date: 'Jul 2', open: 131.2, high: 134.6, low: 129.9, close: 130.4, volume: 41_200_000 },
    { date: 'Jul 3', open: 130.4, high: 133.8, low: 127.1, close: 128.6, volume: 52_800_000 },
    { date: 'Jul 6', open: 128.6, high: 129.4, low: 121.2, close: 123.8, volume: 61_500_000 },
    { date: 'Jul 7', open: 123.8, high: 126.9, low: 122.4, close: 125.1, volume: 44_100_000 },
    { date: 'Jul 8', open: 125.1, high: 131.7, low: 124.8, close: 130.9, volume: 48_600_000 },
    { date: 'Jul 9', open: 130.9, high: 136.4, low: 130.2, close: 135.6, volume: 55_200_000 },
    { date: 'Jul 10', open: 135.6, high: 137.2, low: 132.8, close: 133.4, volume: 39_800_000 },
    { date: 'Jul 13', open: 133.4, high: 139.8, low: 133.1, close: 138.9, volume: 47_300_000 },
    { date: 'Jul 14', open: 138.9, high: 142.6, low: 137.4, close: 141.2, volume: 51_900_000 },
    { date: 'Jul 15', open: 141.2, high: 143.1, low: 136.5, close: 137.8, volume: 58_400_000 },
    { date: 'Jul 16', open: 137.8, high: 140.4, low: 135.9, close: 139.6, volume: 36_700_000 },
    { date: 'Jul 17', open: 139.6, high: 146.2, low: 139.1, close: 145.4, volume: 62_100_000 },
    { date: 'Jul 20', open: 145.4, high: 147.8, low: 141.6, close: 142.3, volume: 49_500_000 },
    { date: 'Jul 21', open: 142.3, high: 144.9, low: 140.8, close: 144.1, volume: 33_200_000 },
    { date: 'Jul 22', open: 144.1, high: 148.6, low: 143.7, close: 147.9, volume: 54_800_000 },
    { date: 'Jul 23', open: 147.9, high: 149.4, low: 144.2, close: 145.6, volume: 42_600_000 },
    { date: 'Jul 24', open: 145.6, high: 151.2, low: 145.1, close: 150.4, volume: 57_300_000 },
];
export const AAPL_CANDLES = [
    { date: 'Jul 1', open: 214.2, high: 216.8, low: 213.1, close: 215.6, volume: 48_200_000 },
    { date: 'Jul 2', open: 215.6, high: 217.4, low: 214.8, close: 216.9, volume: 41_600_000 },
    { date: 'Jul 3', open: 216.9, high: 218.1, low: 212.4, close: 213.2, volume: 55_400_000 },
    { date: 'Jul 6', open: 213.2, high: 214.6, low: 208.9, close: 210.4, volume: 62_800_000 },
    { date: 'Jul 7', open: 210.4, high: 212.8, low: 209.6, close: 211.9, volume: 39_100_000 },
    { date: 'Jul 8', open: 211.9, high: 217.3, low: 211.4, close: 216.8, volume: 51_700_000 },
    { date: 'Jul 9', open: 216.8, high: 219.6, low: 216.1, close: 218.4, volume: 44_300_000 },
    { date: 'Jul 10', open: 218.4, high: 219.2, low: 214.7, close: 215.1, volume: 47_900_000 },
    { date: 'Jul 13', open: 215.1, high: 221.4, low: 214.8, close: 220.6, volume: 53_200_000 },
    { date: 'Jul 14', open: 220.6, high: 223.8, low: 219.9, close: 222.1, volume: 49_800_000 },
    { date: 'Jul 15', open: 222.1, high: 222.9, low: 217.6, close: 218.4, volume: 58_100_000 },
    { date: 'Jul 16', open: 218.4, high: 221.2, low: 217.9, close: 220.8, volume: 36_400_000 },
    { date: 'Jul 17', open: 220.8, high: 226.4, low: 220.3, close: 225.7, volume: 61_500_000 },
    { date: 'Jul 20', open: 225.7, high: 227.1, low: 222.8, close: 223.4, volume: 42_700_000 },
    { date: 'Jul 21', open: 223.4, high: 225.6, low: 222.1, close: 224.9, volume: 33_900_000 },
    { date: 'Jul 22', open: 224.9, high: 229.3, low: 224.4, close: 228.6, volume: 56_200_000 },
    { date: 'Jul 23', open: 228.6, high: 229.8, low: 225.2, close: 226.1, volume: 40_800_000 },
    { date: 'Jul 24', open: 226.1, high: 231.4, low: 225.8, close: 230.2, volume: 52_600_000 },
];
const SOL_PRICES = [
    128.4, 129.1, 127.6, 130.8, 132.4, 131.2, 129.8, 133.6, 136.2, 134.9, 132.1, 135.8, 138.4, 141.2,
    139.6, 137.8, 140.4, 144.1, 146.8, 145.2, 142.6, 147.4, 149.1, 150.4,
];
const NVDA_PRICES = [
    118.2, 119.4, 117.8, 121.6, 124.1, 123.2, 126.8, 129.4, 128.1, 131.6, 134.2, 132.8, 136.4, 139.1,
    137.6, 141.2, 144.8, 143.2, 147.6, 151.4, 149.8, 153.2, 156.1, 158.4,
];
const ETH_PRICES = [
    3420, 3398, 3444, 3482, 3461, 3510, 3548, 3522, 3494, 3556, 3602, 3580, 3624, 3668, 3640, 3612,
    3674, 3718, 3690, 3742, 3788, 3760, 3812, 3846,
];
const TVL_VALUES = [
    6.12, 6.18, 6.09, 6.24, 6.41, 6.36, 6.28, 6.52, 6.71, 6.64, 6.48, 6.69, 6.88, 7.04, 6.96, 6.82,
    7.11, 7.28, 7.19, 7.42, 7.58, 7.51, 7.69, 7.84,
];
function toPriceSeries(values, prefix = 't') {
    return values.map((price, index) => ({ time: `${prefix}${index + 1}`, price }));
}
function toSpark(values) {
    return values.map((value, i) => ({ i, value }));
}
export const SOL_PRICE = toPriceSeries(SOL_PRICES);
export const NVDA_PRICE = toPriceSeries(NVDA_PRICES);
export const ETH_PRICE = toPriceSeries(ETH_PRICES);
export const SOLANA_TVL = toPriceSeries(TVL_VALUES.map((value) => value * 1_000_000_000));
export const WATCHLIST = [
    {
        symbol: 'SOL',
        name: 'Solana',
        price: 150.4,
        change: 17.13,
        series: toSpark(SOL_PRICES),
    },
    {
        symbol: 'ETH',
        name: 'Ethereum',
        price: 3846,
        change: 12.46,
        series: toSpark(ETH_PRICES),
    },
    {
        symbol: 'JUP',
        name: 'Jupiter',
        price: 0.84,
        change: -6.21,
        series: toSpark([0.91, 0.89, 0.9, 0.87, 0.86, 0.88, 0.85, 0.83, 0.84, 0.82, 0.81, 0.84]),
    },
    {
        symbol: 'AAPL',
        name: 'Apple',
        price: 230.2,
        change: 7.47,
        series: toSpark(AAPL_CANDLES.map((row) => row.close)),
    },
    {
        symbol: 'NVDA',
        name: 'NVIDIA',
        price: 158.4,
        change: 34.01,
        series: toSpark(NVDA_PRICES),
    },
];
export function formatUsd(value, compact = false) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: compact ? 'compact' : 'standard',
        maximumFractionDigits: compact ? 2 : value >= 100 ? 2 : value >= 1 ? 2 : 4,
    }).format(value);
}
export function formatPct(value) {
    const sign = value > 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
}
export function seriesDelta(values) {
    if (values.length < 2)
        return 0;
    const first = values[0];
    const last = values[values.length - 1];
    if (first === 0)
        return 0;
    return ((last - first) / first) * 100;
}
export const SERIES = {
    desktop: { label: 'Desktop', color: 'var(--spectrum-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--spectrum-chart-2)' },
};
export const CHART_COLORS = [
    'var(--spectrum-chart-1)',
    'var(--spectrum-chart-2)',
    'var(--spectrum-chart-3)',
    'var(--spectrum-chart-4)',
    'var(--spectrum-chart-5)',
];
export const chartVarsClassName = '[--spectrum-chart-1:#2563eb] [--spectrum-chart-2:#f59e0b] [--spectrum-chart-3:#0d9488] [--spectrum-chart-4:#7c3aed] [--spectrum-chart-5:#64748b] [--spectrum-chart-surface:#fff] [--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] dark:[--spectrum-chart-1:#60a5fa] dark:[--spectrum-chart-2:#fbbf24] dark:[--spectrum-chart-3:#2dd4bf] dark:[--spectrum-chart-4:#a78bfa] dark:[--spectrum-chart-5:#94a3b8] dark:[--spectrum-chart-surface:#0a0a0a] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185]';
export const chartVarsNeutral = '[--spectrum-chart-1:#171717] [--spectrum-chart-2:#737373] [--spectrum-chart-3:#52525b] [--spectrum-chart-4:#a3a3a3] [--spectrum-chart-5:#d4d4d8] [--spectrum-chart-surface:#fff] [--spectrum-chart-up:#059669] [--spectrum-chart-down:#e11d48] dark:[--spectrum-chart-1:#f5f5f5] dark:[--spectrum-chart-2:#a3a3a3] dark:[--spectrum-chart-3:#d4d4d8] dark:[--spectrum-chart-4:#737373] dark:[--spectrum-chart-5:#52525b] dark:[--spectrum-chart-surface:#0a0a0a] dark:[--spectrum-chart-up:#34d399] dark:[--spectrum-chart-down:#fb7185]';
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const BAR_STAGGER = 0.04;
export const BAR_GROW = 0.22;
export const REVEAL_DURATION = 0.28;
export const HOVER_MS = 160;
export const HOVER_OPACITY = 0.28;
export const HOVER_TRANSITION = `opacity ${HOVER_MS}ms cubic-bezier(0.23, 1, 0.32, 1)`;
export function useChartId(prefix = 'chart') {
    const reactId = React.useId().replace(/:/g, '');
    return `${prefix}-${reactId}`;
}
export function useChartMotion() {
    const reduce = Boolean(useReducedMotion());
    return {
        reduce,
        isAnimationActive: !reduce,
        animationDuration: reduce ? 0 : 220,
        ease: EASE_OUT,
    };
}
export function useIntroStartedAt() {
    const [introStartedAt] = React.useState(() => Date.now());
    return introStartedAt;
}
const HoverIndexContext = React.createContext(null);
export function HoverIndexProvider({ value, children, }) {
    return _jsx(HoverIndexContext.Provider, { value: value, children: children });
}
export function readActiveTooltipIndex(state) {
    return typeof state.activeTooltipIndex === 'number' ? state.activeTooltipIndex : null;
}
export function strokeDasharray(variant) {
    return variant === 'solid' ? undefined : '5 5';
}
export function ChartFrame({ className, children, }) {
    return (_jsx("div", { className: cn('h-[280px] w-full text-neutral-400 dark:text-neutral-500', chartVarsClassName, className), children: children }));
}
export function ChartPlotSurface({ children, className, }) {
    return (_jsxs("div", { className: cn('relative min-h-0 flex-1', className), children: [_jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 opacity-[0.22] [background-image:radial-gradient(circle,currentColor_0.55px,transparent_0.55px)] [background-size:12px_12px]" }), _jsx("div", { className: "relative h-full min-h-0", children: children })] }));
}
export function ChartLegend({ items = [
    { label: SERIES.desktop.label, color: SERIES.desktop.color },
    { label: SERIES.mobile.label, color: SERIES.mobile.color },
], className, }) {
    return (_jsx("ul", { className: cn('mb-2 flex justify-end gap-3 text-[11px] tracking-wide text-neutral-500 dark:text-neutral-400', className), children: items.map((item) => (_jsxs("li", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "size-2 shrink-0 rounded-[3px] ring-1 ring-black/5 dark:ring-white/10", style: { background: item.color } }), item.label] }, item.label))) }));
}
export function ChartTooltipContent({ active, payload, label, }) {
    const reduce = Boolean(useReducedMotion());
    if (!active || !payload?.length) {
        return _jsx("span", { className: "invisible block h-10 w-28", "aria-hidden": true });
    }
    return (_jsxs(motion.div, { initial: reduce ? { opacity: 0 } : { opacity: 0, transform: 'scale(0.97)' }, animate: reduce ? { opacity: 1 } : { opacity: 1, transform: 'scale(1)' }, transition: { duration: 0.16, ease: EASE_OUT }, className: "min-w-[7.5rem] rounded-lg border border-neutral-200/70 bg-white/75 px-3 py-2 text-xs shadow-xl backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/70", children: [label != null ? (_jsx("p", { className: "mb-1.5 font-medium text-neutral-900 dark:text-neutral-100", children: String(label) })) : null, _jsx("ul", { className: "flex flex-col gap-1", children: payload
                    .filter((item) => item.type !== 'none')
                    .map((item) => (_jsxs("li", { className: "flex items-center gap-2", children: [_jsx("span", { className: "size-2 shrink-0 rounded-[3px] ring-1 ring-black/5 dark:ring-white/10", style: { background: String(item.color ?? item.payload?.fill ?? SERIES.desktop.color) } }), _jsx("span", { className: "text-neutral-500 dark:text-neutral-400", children: item.name }), _jsx("span", { className: "ml-auto font-mono tabular-nums text-neutral-900 dark:text-neutral-100", children: typeof item.value === 'number' ? item.value.toLocaleString() : String(item.value ?? '') })] }, String(item.dataKey ?? item.name)))) })] }));
}
export const axisTick = {
    fill: 'currentColor',
    fontSize: 11,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
};
export const chartGrid = {
    vertical: false,
    stroke: 'currentColor',
    strokeOpacity: 0.14,
    strokeDasharray: '3 3',
};
export const chartXAxis = {
    axisLine: false,
    tickLine: false,
    tickMargin: 8,
    tick: axisTick,
    minTickGap: 8,
};
export const chartYAxis = {
    axisLine: false,
    tickLine: false,
    tickMargin: 8,
    tick: axisTick,
    width: 44,
};
export function ChartGlowFilter({ id }) {
    return (_jsxs("filter", { id: id, x: "-80%", y: "-80%", width: "260%", height: "260%", children: [_jsx("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "8", result: "blur" }), _jsx("feColorMatrix", { in: "blur", type: "matrix", values: "1 0 0 0 0\n                0 1 0 0 0\n                0 0 1 0 0\n                0 0 0 0.5 0", result: "glow" }), _jsxs("feMerge", { children: [_jsx("feMergeNode", { in: "glow" }), _jsx("feMergeNode", { in: "SourceGraphic" })] })] }));
}
export function RevealMask({ id, introStartedAt, reduce = false, }) {
    // eslint-disable-next-line react-hooks/purity -- one-shot intro is anchored to mount time
    const elapsed = Date.now() - introStartedAt;
    const durationMs = REVEAL_DURATION * 1000;
    const finished = reduce || elapsed >= durationMs;
    const from = elapsed <= 0 ? 0 : Math.min(1, elapsed / durationMs);
    return (_jsx("mask", { id: id, maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse", x: "0", y: "0", width: "100%", height: "100%", children: finished ? (_jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "white" })) : (_jsx(motion.rect, { x: "0", y: "0", width: "100%", height: "100%", fill: "white", initial: { transform: `scaleX(${from})` }, animate: { transform: 'scaleX(1)' }, transition: {
                duration: (durationMs - elapsed) / 1000,
                ease: EASE_OUT,
            }, style: { transformOrigin: 'left center' } })) }));
}
export function AnimatedDashedStroke() {
    const reduce = Boolean(useReducedMotion());
    if (reduce)
        return null;
    return (_jsxs(_Fragment, { children: [_jsx("animate", { attributeName: "stroke-dasharray", values: "5 5; 0 5; 5 5", dur: "1s", repeatCount: "indefinite", calcMode: "linear" }, "dasharray"), _jsx("animate", { attributeName: "stroke-dashoffset", values: "0; -10", dur: "1s", repeatCount: "indefinite", calcMode: "linear" }, "dashoffset")] }));
}
export function ChartRestingDot({ cx, cy, color, maskId, r = 3, }) {
    if (cx == null || cy == null)
        return null;
    return (_jsx("circle", { cx: cx, cy: cy, r: r, fill: color, stroke: "var(--spectrum-chart-surface)", strokeWidth: 1.5, mask: maskId ? `url(#${maskId})` : undefined }));
}
export function ChartActiveDot({ cx, cy, color, }) {
    if (cx == null || cy == null)
        return null;
    return (_jsxs("g", { children: [_jsx("circle", { cx: cx, cy: cy, r: 6.5, fill: "var(--spectrum-chart-surface)" }), _jsx("circle", { cx: cx, cy: cy, r: 3.25, fill: color ?? SERIES.desktop.color })] }));
}
function getBarGrowAnimation({ index, dataLength, horizontal, introStartedAt, reduce, }) {
    if (reduce || index < 0 || dataLength <= 0)
        return null;
    const startMs = index * BAR_STAGGER * 1000;
    const durationMs = BAR_GROW * 1000;
    const endMs = startMs + durationMs;
    const elapsed = Date.now() - introStartedAt;
    if (elapsed >= endMs)
        return null;
    const from = elapsed <= startMs ? 0 : (elapsed - startMs) / durationMs;
    const axis = horizontal ? 'X' : 'Y';
    return {
        initial: { transform: `scale${axis}(${from})` },
        animate: { transform: `scale${axis}(1)` },
        transition: {
            duration: (endMs - Math.max(elapsed, startMs)) / 1000,
            ease: EASE_OUT,
            delay: Math.max(0, startMs - elapsed) / 1000,
        },
        style: {
            transformOrigin: horizontal ? 'left center' : 'center bottom',
        },
    };
}
export function GrowBar({ x = 0, y = 0, width = 0, height = 0, fill, index = 0, background, horizontal = false, introStartedAt, dataLength, reduce = false, radius = 4, stripped = false, glowId, }) {
    const grow = getBarGrowAnimation({
        index,
        dataLength,
        horizontal,
        introStartedAt,
        reduce,
    });
    const hoverIndex = React.useContext(HoverIndexContext);
    const dimmed = hoverIndex != null && hoverIndex !== index;
    const paintedHeight = Math.max(0, height - (stripped && !horizontal ? 3 : 0));
    const paintedWidth = Math.max(0, width - (stripped && horizontal ? 3 : 0));
    const hit = background ?? { x, y, width, height };
    const painted = (_jsxs(_Fragment, { children: [_jsx(Rectangle, { x: x, y: y, width: paintedWidth, height: paintedHeight, radius: radius, fill: fill, filter: glowId ? `url(#${glowId})` : undefined, style: {
                    opacity: dimmed ? HOVER_OPACITY : 1,
                    transition: HOVER_TRANSITION,
                } }), stripped && !horizontal ? (_jsx(Rectangle, { x: x, y: y - 3, width: width, height: 2, radius: 1, fill: fill, style: {
                    opacity: dimmed ? HOVER_OPACITY : 1,
                    transition: HOVER_TRANSITION,
                } })) : null, stripped && horizontal ? (_jsx(Rectangle, { x: x + width - 2, y: y, width: 2, height: height, radius: 1, fill: fill, style: {
                    opacity: dimmed ? HOVER_OPACITY : 1,
                    transition: HOVER_TRANSITION,
                } })) : null] }));
    return (_jsxs("g", { style: { cursor: 'pointer' }, children: [_jsx("rect", { x: hit.x ?? x, y: hit.y ?? y, width: hit.width ?? width, height: hit.height ?? height, fill: "transparent" }), grow ? (_jsx(motion.g, { initial: grow.initial, animate: grow.animate, transition: grow.transition, style: grow.style, children: painted })) : (painted)] }));
}
export function createGrowBarShape(options) {
    function Shape(props) {
        return _jsx(GrowBar, { ...props, ...options });
    }
    Shape.displayName = 'SpectrumGrowBar';
    return Shape;
}
export function markOpacity(active, key) {
    if (active == null)
        return 1;
    return active === key ? 1 : HOVER_OPACITY;
}
export function BarFillDefs({ id, color, variant, }) {
    return (_jsxs(_Fragment, { children: [variant === 'hatched' ? (_jsxs("pattern", { id: `${id}-hatched`, width: "7", height: "7", patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: [_jsx("rect", { width: "7", height: "7", fill: color, opacity: 0.16 }), _jsx("line", { x1: "0", y1: "0", x2: "0", y2: "7", stroke: color, strokeWidth: "2.4" })] })) : null, variant === 'duotone' || variant === 'duotone-reverse' ? (_jsxs("linearGradient", { id: `${id}-${variant}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: color, stopOpacity: variant === 'duotone' ? 1 : 0.28 }), _jsx("stop", { offset: "50%", stopColor: color, stopOpacity: variant === 'duotone' ? 1 : 0.28 }), _jsx("stop", { offset: "50%", stopColor: color, stopOpacity: variant === 'duotone' ? 0.28 : 1 }), _jsx("stop", { offset: "100%", stopColor: color, stopOpacity: variant === 'duotone' ? 0.28 : 1 })] })) : null, variant === 'gradient' ? (_jsxs("linearGradient", { id: `${id}-gradient`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: color, stopOpacity: 1 }), _jsx("stop", { offset: "100%", stopColor: color, stopOpacity: 0.18 })] })) : null, variant === 'stripped' ? (_jsxs("pattern", { id: `${id}-stripped`, width: "8", height: "8", patternUnits: "userSpaceOnUse", children: [_jsx("rect", { width: "8", height: "8", fill: color, opacity: 0.14 }), _jsx("rect", { width: "4", height: "8", fill: color })] })) : null] }));
}
export function barFillUrl(id, variant, color) {
    if (variant === 'default')
        return color;
    return `url(#${id}-${variant})`;
}
export function AreaFillDefs({ id, color, variant, }) {
    return (_jsxs(_Fragment, { children: [variant === 'gradient' || variant === 'gradient-reverse' ? (_jsxs("linearGradient", { id: `${id}-${variant}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "5%", stopColor: color, stopOpacity: variant === 'gradient' ? 0.55 : 0.08 }), _jsx("stop", { offset: "95%", stopColor: color, stopOpacity: variant === 'gradient' ? 0.08 : 0.55 })] })) : null, variant === 'hatched' ? (_jsxs("pattern", { id: `${id}-hatched`, width: "8", height: "8", patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", children: [_jsx("rect", { width: "8", height: "8", fill: color, opacity: 0.1 }), _jsx("line", { x1: "0", y1: "0", x2: "0", y2: "8", stroke: color, strokeWidth: "2" })] })) : null, variant === 'dotted' ? (_jsx("pattern", { id: `${id}-dotted`, width: "6", height: "6", patternUnits: "userSpaceOnUse", children: _jsx("circle", { cx: "1.5", cy: "1.5", r: "1.15", fill: color }) })) : null] }));
}
export function areaFillUrl(id, variant, color) {
    if (variant === 'solid')
        return color;
    return `url(#${id}-${variant})`;
}
const SHIMMER_HEIGHTS = [42, 68, 51, 79, 46, 88, 57, 73, 39, 84, 62, 71];
export function ChartLoadingBars({ count = 12 }) {
    const reduce = Boolean(useReducedMotion());
    return (_jsxs("div", { className: "relative h-full overflow-hidden", children: [_jsx("div", { className: "flex h-full items-end gap-2 px-2 pb-6 pt-8", children: Array.from({ length: count }, (_, index) => (_jsx("div", { className: "flex-1 rounded-sm bg-neutral-200 dark:bg-neutral-800", style: { height: `${SHIMMER_HEIGHTS[index % SHIMMER_HEIGHTS.length]}%` } }, index))) }), reduce ? null : (_jsx(motion.div, { "aria-hidden": true, className: "pointer-events-none absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/55 to-transparent dark:via-white/12", initial: { transform: 'translateX(-120%)' }, animate: { transform: 'translateX(420%)' }, transition: { duration: 1.15, ease: 'linear', repeat: Infinity } }))] }));
}
