// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from "../../../lib/utils.js";
import { ChartDataTable, ChartState, Stat, Keyframes, formatCount, formatPct, intensityColor, mulberry32, onFillClass, seriesVarsClassName, useElementWidth, usePrefersReducedMotion, } from "./chart-engine.js";
const MONTHS = [
    'Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025', 'Jan 2026', 'Feb 2026',
    'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026',
];
function generateCohorts(seed, periods = 12) {
    const rand = mulberry32(seed);
    return MONTHS.map((label, index) => {
        const observed = periods - index;
        const size = Math.round(420 + rand() * 900 + index * 70);
        const retention = [100];
        const quality = 1 + index * 0.012;
        let value = 100;
        for (let p = 1; p < observed; p += 1) {
            const decay = p === 1 ? 0.52 + rand() * 0.12 : 0.9 + rand() * 0.07;
            value = Math.max(2, value * Math.min(0.995, decay * quality));
            retention.push(Math.round(value * 10) / 10);
        }
        return { label, size, retention };
    });
}
export const COHORTS = generateCohorts(90_210);
export function CohortChart({ className, data = COHORTS, period = 'Month', label = 'Signup cohort retention', hue = 'var(--spectrum-series-1)', status = 'ready', onRetry, }) {
    const reduce = usePrefersReducedMotion();
    const [wrapRef, width] = useElementWidth();
    const [hovered, setHovered] = React.useState(null);
    const periods = React.useMemo(() => Math.max(1, ...data.map((c) => c.retention.length)), [data]);
    const averages = React.useMemo(() => {
        const out = [];
        for (let p = 0; p < periods; p += 1) {
            const seen = data.map((c) => c.retention[p]).filter((v) => v != null);
            out.push(seen.length ? seen.reduce((a, b) => a + b, 0) / seen.length : null);
        }
        return out;
    }, [data, periods]);
    const LABEL_W = 92;
    const SIZE_W = 54;
    const HEAD_H = 26;
    const ROW_H = 30;
    const GAP = 2;
    const available = Math.max(160, width - LABEL_W - SIZE_W);
    const colW = Math.max(34, Math.floor(available / periods));
    const w = LABEL_W + SIZE_W + periods * colW;
    const h = HEAD_H + (data.length + 1) * ROW_H + 8;
    const ready = width > 0;
    const totalUsers = data.reduce((sum, c) => sum + c.size, 0);
    const cellX = (col) => LABEL_W + SIZE_W + col * colW;
    return (_jsxs("div", { ref: wrapRef, className: cn('flex w-full flex-col text-neutral-400 dark:text-neutral-500', seriesVarsClassName, className), children: [_jsx(Keyframes, {}), _jsxs("div", { className: "mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2", children: [_jsxs("div", { children: [_jsx("p", { className: "font-mono text-[12px] font-medium tracking-wide text-neutral-950 dark:text-white", children: label }), _jsx("p", { className: "mt-0.5 font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400", children: _jsxs(Stat, { ready: status === 'ready', children: [data.length, " cohorts \u00B7 ", formatCount(totalUsers), " users"] }) })] }), _jsx("p", { className: "font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400", children: _jsxs(Stat, { ready: status === 'ready', children: [period, " 1 avg", ' ', _jsx("span", { className: "font-medium text-neutral-950 dark:text-white", children: averages[1] == null ? '—' : formatPct(averages[1]) })] }) })] }), _jsx(ChartState, { status: status, height: h, variant: "grid", empty: { title: 'No cohorts yet', description: 'Cohorts appear once the first signups complete a period.' }, onRetry: onRetry, children: _jsx("div", { className: "relative w-full overflow-x-auto", children: !ready ? null : (_jsxs("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}`, className: "block select-none", role: "img", "aria-label": `${label}. ${data.length} cohorts over ${periods} periods. ${period} 1 average ${averages[1] == null ? 'unavailable' : formatPct(averages[1])}.`, onPointerLeave: () => setHovered(null), children: [_jsxs("g", { className: "font-mono uppercase tracking-wider", fontSize: 9, fill: "currentColor", children: [_jsx("text", { x: 0, y: HEAD_H - 10, children: "Cohort" }), _jsx("text", { x: LABEL_W, y: HEAD_H - 10, children: "Users" }), Array.from({ length: periods }, (_, col) => (_jsx("text", { x: cellX(col) + colW / 2, y: HEAD_H - 10, textAnchor: "middle", opacity: hovered && hovered.col === col ? 1 : 0.7, children: col }, col)))] }), data.map((cohort, row) => {
                                const y = HEAD_H + row * ROW_H;
                                const rowActive = hovered?.row === row;
                                return (_jsxs("g", { children: [_jsx("text", { x: 0, y: y + ROW_H / 2, dominantBaseline: "middle", fontSize: 11, className: cn('font-mono tabular-nums', rowActive
                                                ? 'fill-neutral-950 dark:fill-white'
                                                : 'fill-neutral-500 dark:fill-neutral-400'), children: cohort.label }), _jsx("text", { x: LABEL_W, y: y + ROW_H / 2, dominantBaseline: "middle", fontSize: 11, className: "fill-neutral-400 font-mono tabular-nums dark:fill-neutral-500", children: formatCount(cohort.size) }), cohort.retention.map((value, col) => {
                                            const intensity = value / 100;
                                            const active = hovered?.row === row && hovered?.col === col;
                                            const inCross = hovered != null && (hovered.row === row || hovered.col === col);
                                            return (_jsxs("g", { onPointerEnter: () => setHovered({ row, col }), style: {
                                                    animation: reduce
                                                        ? undefined
                                                        : `spectrum-mc-fade 300ms ease-out ${Math.min(col * 22 + row * 12, 520)}ms both`,
                                                }, children: [_jsx("rect", { x: cellX(col) + GAP / 2, y: y + GAP / 2, width: colW - GAP, height: ROW_H - GAP, rx: 4, fill: intensityColor(intensity, hue), stroke: active ? 'currentColor' : 'transparent', strokeWidth: 1.5, className: "text-neutral-900 dark:text-white", style: {
                                                            opacity: hovered && !inCross ? 0.4 : 1,
                                                            transition: reduce ? undefined : 'opacity 140ms ease-out',
                                                        } }), _jsx("text", { x: cellX(col) + colW / 2, y: y + ROW_H / 2, textAnchor: "middle", dominantBaseline: "middle", fontSize: 10, fontWeight: 500, className: cn('pointer-events-none font-mono tabular-nums', onFillClass(intensity)), style: {
                                                            opacity: hovered && !inCross ? 0.45 : 1,
                                                            transition: reduce ? undefined : 'opacity 140ms ease-out',
                                                        }, children: colW >= 40 ? value.toFixed(0) : '' })] }, col));
                                        })] }, cohort.label));
                            }), _jsxs("g", { children: [_jsx("line", { x1: 0, x2: w, y1: HEAD_H + data.length * ROW_H + 2, y2: HEAD_H + data.length * ROW_H + 2, stroke: "currentColor", strokeOpacity: 0.16, shapeRendering: "crispEdges" }), _jsx("text", { x: 0, y: HEAD_H + data.length * ROW_H + ROW_H / 2 + 4, dominantBaseline: "middle", fontSize: 11, fontWeight: 600, className: "fill-neutral-950 font-mono dark:fill-white", children: "Average" }), averages.map((value, col) => value == null ? null : (_jsx("text", { x: cellX(col) + colW / 2, y: HEAD_H + data.length * ROW_H + ROW_H / 2 + 4, textAnchor: "middle", dominantBaseline: "middle", fontSize: 10, fontWeight: 600, className: "fill-neutral-700 font-mono tabular-nums dark:fill-neutral-200", opacity: hovered && hovered.col !== col ? 0.45 : 1, children: colW >= 40 ? value.toFixed(0) : '' }, col)))] })] })) }) }), _jsx(ChartDataTable, { caption: `${label} — retention by cohort and ${period.toLowerCase()}`, columns: ['Cohort', 'Users', ...Array.from({ length: periods }, (_, i) => `${period} ${i}`)], rows: data.map((c) => [
                    c.label,
                    c.size,
                    ...Array.from({ length: periods }, (_, i) => c.retention[i] == null ? '—' : formatPct(c.retention[i])),
                ]) }), _jsx("p", { className: "mt-2 h-4 font-mono text-[11px] tabular-nums text-neutral-600 transition-opacity duration-150 dark:text-neutral-300", style: { opacity: hovered ? 1 : 0 }, "aria-live": "polite", children: hovered && data[hovered.row]?.retention[hovered.col] != null
                    ? `${data[hovered.row].label} · ${period} ${hovered.col} · ${formatPct(data[hovered.row].retention[hovered.col])} of ${formatCount(data[hovered.row].size)} retained`
                    : ' ' })] }));
}
export function DefaultCohortChart(props) {
    return _jsx(CohortChart, { ...props });
}
export function WeeklyCohortChart(props) {
    return (_jsx(CohortChart, { data: generateCohorts(31_337), period: "Week", label: "Weekly activation cohorts", hue: "var(--spectrum-series-3)", ...props }));
}
