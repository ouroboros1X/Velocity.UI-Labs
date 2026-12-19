// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from "../../../lib/utils.js";
import { ChartState, DOWN, EASE, Keyframes, UP, formatMoney, generateOrderBook, marketVarsClassName, mulberry32, usePrefersReducedMotion, } from "./chart-engine.js";
export const SOL_LADDER = generateOrderBook({ mid: 245.85, seed: 90_210, levels: 9, depth: 820 });
export const ETH_LADDER = generateOrderBook({
    mid: 3_842.6,
    seed: 55_318,
    levels: 9,
    tick: 0.4,
    depth: 140,
});
function formatSpread(spread, mid) {
    const digits = mid >= 100 ? 2 : mid >= 1 ? 3 : 5;
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(spread);
}
function compactSize(value) {
    return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: value >= 100 ? 1 : 2,
    }).format(value);
}
function BookRow({ row, maxTotal, highlighted, flashed, flashKey, reduce, onEnter, }) {
    const color = row.side === 'bid' ? UP : DOWN;
    const depth = Math.max(0.02, row.total / maxTotal);
    return (_jsxs("li", { onPointerEnter: onEnter, className: "relative flex h-[22px] cursor-default items-center px-2 font-mono text-[11px] tabular-nums", children: [_jsx("span", { "aria-hidden": true, className: "absolute inset-y-px right-1 rounded-[3px]", style: {
                    width: `calc(${(depth * 100).toFixed(2)}% - 4px)`,
                    background: color,
                    opacity: highlighted ? 0.28 : 0.13,
                    transition: reduce ? undefined : `opacity 140ms ease-out, width 320ms ${EASE}`,
                } }), flashed && !reduce ? (_jsx("span", { "aria-hidden": true, className: "absolute inset-y-0 left-0 right-0", style: { background: color, animation: 'spectrum-mc-flash 520ms ease-out forwards' } }, flashKey)) : null, _jsx("span", { className: "relative z-10 w-[38%] text-left", style: { color }, children: formatMoney(row.price) }), _jsx("span", { className: "relative z-10 w-[31%] text-right text-neutral-700 dark:text-neutral-300", children: compactSize(row.size) }), _jsx("span", { className: "relative z-10 w-[31%] text-right text-neutral-400 dark:text-neutral-500", children: compactSize(row.total) })] }));
}
export function OrderBookLadder({ className, book = SOL_LADDER, symbol = 'SOL', live = false, status = 'ready', onRetry, }) {
    const reduce = usePrefersReducedMotion();
    const [hovered, setHovered] = React.useState(null);
    const [nonce, setNonce] = React.useState(0);
    const current = React.useMemo(() => {
        if (!live || nonce === 0)
            return book;
        const rand = mulberry32(0xb00c + nonce);
        const jitter = (levels) => {
            let total = 0;
            return levels.map((level) => {
                const size = Math.max(1, Math.round(level.size * (0.82 + rand() * 0.4)));
                total += size;
                return { ...level, size, total };
            });
        };
        return { ...book, bids: jitter(book.bids), asks: jitter(book.asks) };
    }, [book, live, nonce]);
    React.useEffect(() => {
        if (!live)
            return;
        const id = window.setInterval(() => setNonce((n) => n + 1), 1400);
        return () => window.clearInterval(id);
    }, [live]);
    const flashed = React.useMemo(() => {
        const next = new Set();
        if (!live || nonce === 0)
            return next;
        const rand = mulberry32(0xf1a5 + nonce);
        for (const side of ['bid', 'ask']) {
            const levels = side === 'bid' ? current.bids : current.asks;
            for (let i = 0; i < levels.length; i += 1) {
                if (rand() > 0.62)
                    next.add(`${side}-${i}`);
            }
        }
        return next;
    }, [live, nonce, current]);
    const maxTotal = Math.max(current.bids[current.bids.length - 1]?.total ?? 1, current.asks[current.asks.length - 1]?.total ?? 1, 1);
    const bestBid = current.bids[0]?.price ?? current.mid;
    const bestAsk = current.asks[0]?.price ?? current.mid;
    const spread = bestAsk - bestBid;
    const askRows = current.asks
        .map((level, index) => ({ ...level, side: 'ask', index }))
        .reverse();
    const bidRows = current.bids.map((level, index) => ({
        ...level,
        side: 'bid',
        index,
    }));
    const isHighlighted = (row) => hovered != null && hovered.side === row.side && row.index <= hovered.index;
    return (_jsxs("div", { className: cn('w-full overflow-hidden rounded-xl border border-black/8 dark:border-white/10', marketVarsClassName, className), onPointerLeave: () => setHovered(null), children: [_jsx(Keyframes, {}), _jsxs("div", { className: "flex items-center justify-between border-b border-black/6 px-2.5 py-2 dark:border-white/8", children: [_jsxs("span", { className: "font-mono text-[11px] font-medium tracking-wide text-neutral-950 dark:text-white", children: [symbol, " ", _jsx("span", { className: "text-neutral-400", children: "Order book" })] }), live ? (_jsxs("span", { className: "inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400", children: [_jsx("span", { className: "size-1.5 rounded-full", style: {
                                    background: UP,
                                    animation: reduce ? undefined : 'spectrum-mc-fade 1.1s ease-in-out infinite alternate',
                                } }), "Live"] })) : null] }), _jsxs(ChartState, { status: status, height: 320, variant: "rows", empty: { title: 'Book is empty', description: 'No resting orders on this pair right now.' }, onRetry: onRetry, children: [_jsxs("div", { className: "flex px-2 py-1.5 font-mono text-[9.5px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500", children: [_jsx("span", { className: "w-[38%]", children: "Price" }), _jsx("span", { className: "w-[31%] text-right", children: "Size" }), _jsx("span", { className: "w-[31%] text-right", children: "Total" })] }), _jsx("ul", { children: askRows.map((row) => (_jsx(BookRow, { row: row, maxTotal: maxTotal, highlighted: isHighlighted(row), flashed: flashed.has(`ask-${row.index}`), flashKey: nonce, reduce: reduce, onEnter: () => setHovered({ side: 'ask', index: row.index }) }, `ask-${row.index}`))) }), _jsxs("div", { className: "my-1 flex items-center justify-between border-y border-black/6 bg-black/[0.02] px-2 py-1.5 font-mono text-[11px] tabular-nums dark:border-white/8 dark:bg-white/[0.03]", children: [_jsx("span", { className: "font-medium text-neutral-950 dark:text-white", children: formatMoney(current.mid) }), _jsxs("span", { className: "text-[10px] text-neutral-400 dark:text-neutral-500", children: ["spread ", formatSpread(spread, current.mid), " \u00B7 ", ((spread / current.mid) * 100).toFixed(3), "%"] })] }), _jsx("ul", { className: "pb-1", children: bidRows.map((row) => (_jsx(BookRow, { row: row, maxTotal: maxTotal, highlighted: isHighlighted(row), flashed: flashed.has(`bid-${row.index}`), flashKey: nonce, reduce: reduce, onEnter: () => setHovered({ side: 'bid', index: row.index }) }, `bid-${row.index}`))) })] })] }));
}
export function DefaultOrderBook(props) {
    return _jsx(OrderBookLadder, { ...props });
}
export function LiveOrderBook(props) {
    return _jsx(OrderBookLadder, { live: true, ...props });
}
export function EthereumOrderBook(props) {
    return _jsx(OrderBookLadder, { book: ETH_LADDER, symbol: "ETH", ...props });
}
