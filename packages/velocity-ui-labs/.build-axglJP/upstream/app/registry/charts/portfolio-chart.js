// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from "../../../lib/utils.js";
import { ChartDataTable, ChartState, DATE_FULL, DATE_SHORT, DAY_MS, DOWN, EASE, Keyframes, MARKET_RANGES, RangeSelector, RollingNumber, SURFACE, UP, formatAxisPrice, formatMoney, formatSignedPct, marketVarsClassName, monotonePath, mulberry32, niceTicks, useElementWidth, useHoverIndexKeys, usePrefersReducedMotion, useTween, useTweenNumber, } from "./chart-engine.js";
const SERIES_END = Date.UTC(2026, 7, 21);
const SERIES_LEN = 420;
function generatePortfolio(seed, start) {
    const rand = mulberry32(seed);
    const out = [];
    let value = start;
    let basis = start;
    for (let i = 0; i < SERIES_LEN; i += 1) {
        if (i > 0 && i % 30 === 0) {
            const add = Math.round(start * 0.045);
            basis += add;
            value += add;
        }
        value = Math.max(1, value * (1 + (rand() - 0.47) * 0.021));
        out.push({
            t: SERIES_END - (SERIES_LEN - 1 - i) * DAY_MS,
            value: Math.round(value),
            basis: Math.round(basis),
        });
    }
    return out;
}
export const PORTFOLIO = generatePortfolio(31_337, 42_000);
const PAD = { top: 12, right: 66, bottom: 22, left: 12 };
const DRAWDOWN_SHARE = 0.24;
const GAP = 14;
export function PortfolioChart({ className, data = PORTFOLIO, label = 'Portfolio', ranges = MARKET_RANGES, defaultRange = '1Y', showDrawdown = true, height = 400, status = 'ready', onRetry, }) {
    const reduce = usePrefersReducedMotion();
    const [wrapRef, width] = useElementWidth();
    const svgRef = React.useRef(null);
    const [rangeLabel, setRangeLabel] = React.useState(() => ranges.find((r) => r.label === defaultRange)?.label ?? ranges[ranges.length - 1].label);
    const [hoverIndex, setHoverIndex] = React.useState(null);
    const range = ranges.find((r) => r.label === rangeLabel) ?? ranges[ranges.length - 1];
    const view = React.useMemo(() => {
        const bars = range.bars;
        if (bars == null || bars >= data.length)
            return data;
        return data.slice(data.length - bars);
    }, [data, range.bars]);
    const n = view.length;
    const drawdowns = React.useMemo(() => {
        const out = [];
        let peak = -Infinity;
        for (const point of view) {
            peak = Math.max(peak, point.value);
            out.push(peak > 0 ? ((point.value - peak) / peak) * 100 : 0);
        }
        return out;
    }, [view]);
    const maxDrawdown = React.useMemo(() => Math.min(0, ...drawdowns), [drawdowns]);
    const w = Math.max(width, 260);
    const h = height;
    const x0 = PAD.left;
    const x1 = w - PAD.right;
    const plotW = Math.max(1, x1 - x0);
    const innerTop = PAD.top;
    const innerBottom = h - PAD.bottom;
    const ddH = showDrawdown ? (innerBottom - innerTop) * DRAWDOWN_SHARE : 0;
    const valueTop = innerTop;
    const valueBottom = innerBottom - (showDrawdown ? ddH + GAP : 0);
    const ddTop = innerBottom - ddH;
    const step = plotW / Math.max(n, 1);
    const cx = React.useCallback((i) => x0 + step * (i + 0.5), [x0, step]);
    const rawDomain = React.useMemo(() => {
        if (!n)
            return [0, 1];
        let lo = Infinity;
        let hi = -Infinity;
        for (const p of view) {
            lo = Math.min(lo, p.value, p.basis);
            hi = Math.max(hi, p.value, p.basis);
        }
        const pad = (hi - lo) * 0.12 || Math.abs(hi) * 0.05 || 1;
        return [lo - pad, hi + pad];
    }, [view, n]);
    const [dLo, dHi] = useTween([rawDomain[0], rawDomain[1]], { duration: 520, enabled: !reduce });
    const valueY = React.useCallback((v) => valueBottom - ((v - dLo) / (dHi - dLo || 1)) * (valueBottom - valueTop), [dLo, dHi, valueBottom, valueTop]);
    const ddY = React.useCallback((v) => ddTop + (Math.abs(v) / Math.max(1, Math.abs(maxDrawdown))) * ddH, [ddTop, ddH, maxDrawdown]);
    const valuePath = React.useMemo(() => monotonePath(view.map((p, i) => ({ x: cx(i), y: valueY(p.value) }))), [view, cx, valueY]);
    const basisPath = React.useMemo(() => monotonePath(view.map((p, i) => ({ x: cx(i), y: valueY(p.basis) }))), [view, cx, valueY]);
    const ddPath = React.useMemo(() => {
        if (!showDrawdown || !n)
            return '';
        const line = monotonePath(drawdowns.map((v, i) => ({ x: cx(i), y: ddY(v) })));
        return `${line}L${cx(n - 1)},${ddTop}L${cx(0)},${ddTop}Z`;
    }, [showDrawdown, drawdowns, cx, ddY, ddTop, n]);
    const valueTicks = React.useMemo(() => niceTicks(dLo, dHi, 4), [dLo, dHi]);
    const timeTicks = React.useMemo(() => {
        if (!n)
            return [];
        const want = Math.max(2, Math.min(6, Math.floor(plotW / 96)));
        const gap = Math.max(1, Math.floor((n - 1) / (want - 1 || 1)));
        const out = [];
        for (let i = 0; i < n; i += gap)
            out.push(i);
        if (out[out.length - 1] !== n - 1) {
            while (out.length && cx(n - 1) - cx(out[out.length - 1]) < 62)
                out.pop();
            out.push(n - 1);
        }
        return out;
    }, [n, plotW, cx]);
    const activeIndex = hoverIndex ?? n - 1;
    const active = view[activeIndex];
    const activeDd = drawdowns[activeIndex] ?? 0;
    const pnl = active ? active.value - active.basis : 0;
    const pnlPct = active && active.basis ? (pnl / active.basis) * 100 : 0;
    const up = pnl >= 0;
    const readoutColor = up ? UP : DOWN;
    const latest = view[n - 1];
    const dirColor = latest && latest.value >= latest.basis ? UP : DOWN;
    const displayValue = useTweenNumber(active?.value ?? 0, {
        duration: 260,
        enabled: !reduce && hoverIndex == null,
    });
    const onKeyDown = useHoverIndexKeys({ count: n, setIndex: setHoverIndex });
    const onMove = (clientX) => {
        const svg = svgRef.current;
        if (!svg)
            return;
        const box = svg.getBoundingClientRect();
        const x = ((clientX - box.left) / box.width) * w;
        setHoverIndex(Math.max(0, Math.min(n - 1, Math.floor((x - x0) / step))));
    };
    const uid = React.useId().replace(/:/g, '');
    const ready = width > 0;
    const introKey = rangeLabel;
    return (_jsxs("div", { ref: wrapRef, className: cn('flex w-full flex-col text-neutral-400 dark:text-neutral-500', marketVarsClassName, className), children: [_jsx(Keyframes, {}), _jsxs("div", { className: "mb-3 flex flex-wrap items-start justify-between gap-x-4 gap-y-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-mono text-[12px] font-medium tracking-wide text-neutral-950 dark:text-white", children: label }), _jsxs("div", { className: "mt-1 flex items-end gap-2.5", children: [_jsx(RollingNumber, { value: hoverIndex != null ? (active?.value ?? 0) : displayValue, format: (v) => formatMoney(v, true), animate: !reduce, className: "font-mono text-[26px] font-medium text-neutral-950 dark:text-white" }), _jsxs("span", { className: "mb-1 font-mono text-[12px] tabular-nums", style: { color: readoutColor }, children: [up ? '+' : '−', formatMoney(Math.abs(pnl), true).replace('$', '$'), " (", formatSignedPct(pnlPct), ")"] })] }), _jsxs("div", { className: "mt-1.5 flex flex-wrap items-center gap-x-3 font-mono text-[10.5px] tabular-nums", children: [_jsx("span", { className: "text-neutral-400 dark:text-neutral-500", children: active ? DATE_FULL.format(active.t) : '' }), _jsxs("span", { className: "text-neutral-500 dark:text-neutral-400", children: ["Basis", ' ', _jsx("span", { className: "text-neutral-950 dark:text-white", children: formatMoney(active?.basis ?? 0, true) })] }), _jsxs("span", { className: "text-neutral-500 dark:text-neutral-400", children: ["Drawdown", ' ', _jsxs("span", { style: { color: activeDd < -0.05 ? DOWN : undefined }, className: "text-neutral-950 dark:text-white", children: [activeDd.toFixed(2), "%"] })] }), _jsxs("span", { className: "text-neutral-500 dark:text-neutral-400", children: ["Max DD ", _jsxs("span", { className: "text-neutral-950 dark:text-white", children: [maxDrawdown.toFixed(2), "%"] })] })] })] }), _jsx(RangeSelector, { ranges: ranges, value: rangeLabel, onChange: setRangeLabel, reduce: reduce })] }), _jsx(ChartState, { status: status, height: height, variant: "line", empty: { title: 'No positions', description: 'Once the account holds a position its value will be tracked here.' }, onRetry: onRetry, children: _jsx("div", { className: "relative w-full", style: { height }, children: !ready ? null : (_jsxs("svg", { ref: svgRef, width: w, height: h, viewBox: `0 0 ${w} ${h}`, className: "block w-full touch-pan-y select-none overflow-visible", role: "img", "aria-label": `${label} value ${formatMoney(view[n - 1]?.value ?? 0)}, ${formatSignedPct(pnlPct)} against cost basis. Max drawdown ${maxDrawdown.toFixed(2)} percent.`, tabIndex: 0, onKeyDown: onKeyDown, onBlur: () => setHoverIndex(null), onPointerMove: (e) => onMove(e.clientX), onPointerDown: (e) => onMove(e.clientX), onPointerLeave: () => setHoverIndex(null), children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: `${uid}-value`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: dirColor, stopOpacity: 0.26 }), _jsx("stop", { offset: "100%", stopColor: dirColor, stopOpacity: 0 })] }), _jsxs("linearGradient", { id: `${uid}-dd`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: DOWN, stopOpacity: 0.32 }), _jsx("stop", { offset: "100%", stopColor: DOWN, stopOpacity: 0.04 })] })] }), _jsx("g", { shapeRendering: "crispEdges", children: valueTicks.map((tick) => {
                                    const y = valueY(tick);
                                    if (y < valueTop - 1 || y > valueBottom + 1)
                                        return null;
                                    return (_jsx("line", { x1: x0, x2: x1, y1: y, y2: y, stroke: "currentColor", strokeOpacity: 0.12, strokeDasharray: "2 4" }, tick));
                                }) }), _jsx("g", { className: "font-mono", children: valueTicks.map((tick) => {
                                    const y = valueY(tick);
                                    if (y < valueTop - 1 || y > valueBottom + 1)
                                        return null;
                                    return (_jsx("text", { x: x1 + 8, y: y, dominantBaseline: "middle", fontSize: 10.5, fill: "currentColor", className: "tabular-nums", children: formatAxisPrice(tick) }, tick));
                                }) }), _jsxs("g", { children: [_jsx("path", { d: `${valuePath}L${cx(n - 1)},${valueBottom}L${cx(0)},${valueBottom}Z`, fill: `url(#${uid}-value)`, style: reduce ? undefined : { animation: 'spectrum-mc-fade 560ms ease-out both' } }), _jsx("path", { d: basisPath, fill: "none", stroke: "currentColor", strokeOpacity: 0.5, strokeWidth: 1.4, strokeDasharray: "5 4" }), _jsx("path", { d: valuePath, fill: "none", stroke: dirColor, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", pathLength: 1, style: reduce
                                            ? undefined
                                            : { strokeDasharray: 1, animation: `spectrum-mc-draw 900ms ${EASE} both` } })] }, `${introKey}-value`), showDrawdown ? (_jsxs("g", { children: [_jsx("line", { x1: x0, x2: x1, y1: ddTop, y2: ddTop, stroke: "currentColor", strokeOpacity: 0.18, shapeRendering: "crispEdges" }), _jsx("path", { d: ddPath, fill: `url(#${uid}-dd)`, stroke: DOWN, strokeWidth: 1.2, strokeOpacity: 0.75, style: reduce ? undefined : { animation: 'spectrum-mc-fade 620ms ease-out 120ms both' } }), _jsx("text", { x: x0 + 2, y: ddTop - 5, fontSize: 9.5, fontWeight: 600, fill: "currentColor", opacity: 0.55, className: "font-mono uppercase tracking-wider", children: "Drawdown" }), _jsxs("text", { x: x1 + 8, y: ddTop + ddH, dominantBaseline: "middle", fontSize: 9.5, fill: "currentColor", className: "font-mono tabular-nums", children: [maxDrawdown.toFixed(1), "%"] })] }, `${introKey}-dd`)) : null, _jsx("g", { className: "font-mono", children: timeTicks.map((i) => {
                                    const point = view[i];
                                    if (!point)
                                        return null;
                                    return (_jsx("text", { x: Math.max(x0 + 14, Math.min(x1 - 14, cx(i))), y: innerBottom + 14, textAnchor: "middle", fontSize: 10.5, fill: "currentColor", className: "tabular-nums", children: DATE_SHORT.format(point.t) }, i));
                                }) }), hoverIndex != null && view[hoverIndex] ? (_jsxs("g", { children: [_jsx("line", { x1: cx(hoverIndex), x2: cx(hoverIndex), y1: valueTop, y2: innerBottom, stroke: "currentColor", strokeOpacity: 0.42, strokeDasharray: "3 3" }), _jsx("circle", { cx: cx(hoverIndex), cy: valueY(view[hoverIndex].value), r: 4.5, fill: SURFACE, stroke: dirColor, strokeWidth: 2 }), _jsx("circle", { cx: cx(hoverIndex), cy: valueY(view[hoverIndex].basis), r: 3, fill: SURFACE, stroke: "currentColor", strokeOpacity: 0.6, strokeWidth: 1.75 }), _jsxs("g", { transform: `translate(${Math.max(x0 + 28, Math.min(x1 - 28, cx(hoverIndex)))}, ${innerBottom + 4})`, children: [_jsx("rect", { x: -27, y: 0, width: 54, height: 16, rx: 4, className: "fill-neutral-900 dark:fill-white" }), _jsx("text", { x: 0, y: 8.5, textAnchor: "middle", dominantBaseline: "middle", fontSize: 10, fontWeight: 600, className: "fill-white font-mono tabular-nums dark:fill-neutral-950", children: DATE_SHORT.format(view[hoverIndex].t) })] })] })) : null] })) }) }), _jsx(ChartDataTable, { caption: `${label} — value, cost basis and drawdown by date`, columns: ['Date', 'Value', 'Basis', 'Drawdown %'], rows: view.map((p, i) => [DATE_SHORT.format(p.t), formatMoney(p.value), formatMoney(p.basis), drawdowns[i].toFixed(2)]) })] }));
}
export function DefaultPortfolioChart(props) {
    return _jsx(PortfolioChart, { ...props });
}
export function FlatPortfolioChart(props) {
    return _jsx(PortfolioChart, { showDrawdown: false, height: 300, defaultRange: "6M", ...props });
}
