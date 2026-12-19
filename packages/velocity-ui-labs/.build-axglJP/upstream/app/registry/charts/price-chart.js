// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { cn } from "../../../lib/utils.js";
import { AreaFillDefs, ChartActiveDot, ChartFrame, ChartGlowFilter, chartGrid, ChartLoadingBars, ChartPlotSurface, chartXAxis, chartYAxis, ETH_PRICE, EASE_OUT, NVDA_PRICE, RevealMask, SOL_PRICE, SOLANA_TVL, areaFillUrl, formatPct, formatUsd, seriesDelta, strokeDasharray, useChartId, useChartMotion, useIntroStartedAt, } from "./chart-kit.js";
function formatPrice(value, format) {
    if (format === 'index')
        return value.toFixed(1);
    return formatUsd(value, format === 'compact');
}
function rebase(data) {
    const base = data[0]?.price ?? 1;
    return data.map((row) => ({ time: row.time, price: (row.price / base) * 100 }));
}
function mergeCompare(data, compare) {
    if (!compare)
        return data.map((row) => ({ ...row }));
    const byTime = new Map(compare.data.map((row) => [row.time, row.price]));
    return data.map((row) => ({ ...row, compare: byTime.get(row.time) }));
}
function PriceTooltip({ active, payload, compact, symbol, compareLabel, format, }) {
    if (!active || !payload?.length) {
        return _jsx("span", { className: "invisible block h-10 w-28", "aria-hidden": true });
    }
    return (_jsx(motion.div, { initial: { opacity: 0, transform: 'scale(0.97)' }, animate: { opacity: 1, transform: 'scale(1)' }, transition: { duration: 0.16, ease: EASE_OUT }, className: "min-w-[7.5rem] rounded-lg border border-neutral-200/70 bg-white/75 px-3 py-2 text-xs shadow-xl backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/70", children: _jsx("ul", { className: "flex flex-col gap-1", children: payload
                .filter((item) => item.value != null && item.dataKey !== undefined)
                .map((item) => (_jsxs("li", { className: "flex items-center gap-2", children: [_jsx("span", { className: "size-2 shrink-0 rounded-[3px] ring-1 ring-black/5 dark:ring-white/10", style: { background: String(item.color) } }), _jsx("span", { className: "text-neutral-500", children: item.dataKey === 'compare' ? compareLabel : symbol }), _jsx("span", { className: "ml-auto font-mono tabular-nums text-neutral-900 dark:text-neutral-100", children: formatPrice(Number(item.value), format) })] }, String(item.dataKey)))) }) }));
}
export function PriceChart({ className, data = SOL_PRICE, symbol = 'SOL', name = 'Solana', compact = false, format, compare, glowing = false, isLoading = false, }) {
    const id = useChartId('price');
    const { reduce } = useChartMotion();
    const introStartedAt = useIntroStartedAt();
    const glowId = `${id}-glow`;
    const maskId = `${id}-reveal`;
    const maskStyle = reduce ? undefined : { mask: `url(#${maskId})` };
    const resolvedFormat = format ?? (compact ? 'compact' : 'usd');
    const prices = data.map((row) => row.price);
    const last = prices[prices.length - 1] ?? 0;
    const delta = seriesDelta(prices);
    const up = delta >= 0;
    const color = up ? 'var(--spectrum-chart-up)' : 'var(--spectrum-chart-down)';
    const rows = mergeCompare(data, compare);
    return (_jsxs(ChartFrame, { className: cn('flex flex-col', className), children: [_jsxs("div", { className: "mb-1 flex items-end justify-between gap-3 px-0.5", children: [_jsxs("div", { className: "min-w-0", children: [_jsxs("p", { className: "font-mono text-[11px] tracking-wide text-neutral-500", children: [symbol, _jsx("span", { className: "ml-1.5 text-neutral-400 dark:text-neutral-500", children: name })] }), _jsx("p", { className: "font-mono text-lg font-medium tabular-nums text-neutral-950 dark:text-white", children: formatPrice(last, resolvedFormat) })] }), _jsx("p", { className: cn('mb-0.5 font-mono text-[12px] tabular-nums', up ? 'text-neutral-950 dark:text-white' : 'text-neutral-500'), children: formatPct(delta) })] }), isLoading ? (_jsx(ChartLoadingBars, {})) : (_jsx(ChartPlotSurface, { children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(ComposedChart, { data: rows, margin: { top: 8, right: 8, left: 0, bottom: 0 }, children: [_jsxs("defs", { children: [_jsx(AreaFillDefs, { id: `${id}-fill`, color: color, variant: "gradient" }), glowing ? _jsx(ChartGlowFilter, { id: glowId }) : null, _jsx(RevealMask, { id: maskId, introStartedAt: introStartedAt, reduce: reduce })] }), _jsx(CartesianGrid, { ...chartGrid }), _jsx(XAxis, { ...chartXAxis, dataKey: "time", tickFormatter: () => '', height: 8 }), _jsx(YAxis, { ...chartYAxis, domain: ([min, max]) => {
                                    const pad = (max - min) * 0.18 || Math.abs(max) * 0.02 || 1;
                                    return [min - pad, max + pad];
                                }, tickFormatter: (value) => formatPrice(value, resolvedFormat), width: 64 }), _jsx(Tooltip, { cursor: { stroke: 'currentColor', strokeOpacity: 0.22, strokeDasharray: '4 4' }, content: _jsx(PriceTooltip, { compact: compact, symbol: symbol, compareLabel: compare?.label, format: resolvedFormat }) }), _jsx(Area, { type: "monotone", dataKey: "price", name: symbol, stroke: color, strokeWidth: 2, fill: areaFillUrl(`${id}-fill`, 'gradient', color), isAnimationActive: false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: color })), filter: glowing ? `url(#${glowId})` : undefined, style: maskStyle }), compare ? (_jsx(Line, { type: "monotone", dataKey: "compare", name: compare.label, stroke: "var(--spectrum-chart-2)", strokeWidth: 1.75, strokeDasharray: strokeDasharray('dashed'), dot: false, activeDot: (props) => (_jsx(ChartActiveDot, { cx: props.cx, cy: props.cy, color: "var(--spectrum-chart-2)" })), isAnimationActive: false, style: maskStyle })) : null] }) }) }))] }));
}
export function DefaultPriceChart(props) {
    return _jsx(PriceChart, { ...props });
}
export function StockPriceChart(props) {
    return _jsx(PriceChart, { data: NVDA_PRICE, symbol: "NVDA", name: "NVIDIA", ...props });
}
export function TvlPriceChart(props) {
    return _jsx(PriceChart, { data: SOLANA_TVL, symbol: "TVL", name: "Solana DeFi", compact: true, ...props });
}
export function ComparePriceChart(props) {
    return (_jsx(PriceChart, { data: rebase(SOL_PRICE), symbol: "SOL", name: "vs ETH \u00B7 rebased 100", format: "index", compare: { label: 'ETH', data: rebase(ETH_PRICE) }, ...props }));
}
export function GlowingPriceChart(props) {
    return _jsx(PriceChart, { glowing: true, ...props });
}
