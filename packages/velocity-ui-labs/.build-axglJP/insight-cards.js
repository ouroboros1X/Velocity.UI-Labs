// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-grow { from { opacity: 0.4; transform: scaleY(0.2) } to { opacity: 1; transform: none } }
`;
export function InsightCards({ insights, variant = 'Grid', className }) {
    return (_jsxs("div", { className: cn('w-full max-w-[520px] gap-2.5', variant === 'Grid' ? 'grid sm:grid-cols-2' : 'flex flex-col', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), insights.map((insight) => {
                const positive = (insight.change ?? 0) >= 0;
                return (_jsxs("div", { className: "rounded-xl border border-black/[0.07] bg-white p-3.5 transition-[border-color] duration-150 hover:border-black/[0.14] dark:border-white/[0.08] dark:bg-[#0B0B0D] dark:hover:border-white/[0.16]", children: [_jsxs("div", { className: "flex items-start justify-between gap-3", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "truncate text-[11.5px] font-medium text-neutral-500 dark:text-neutral-400", children: insight.label }), _jsx("p", { className: "mt-1 font-mono text-[20px] font-medium tabular-nums tracking-[-0.5px] text-neutral-900 dark:text-neutral-50", children: insight.value })] }), insight.spark && insight.spark.length > 0 && (_jsx("span", { "aria-hidden": true, className: "flex h-8 items-end gap-[2px]", children: insight.spark.map((point, index) => (_jsx("span", { className: cn('w-[3px] origin-bottom rounded-sm transition-[height] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:animate-[su-grow_400ms_cubic-bezier(0.23,1,0.32,1)_both]', index === insight.spark.length - 1
                                            ? 'bg-neutral-900 dark:bg-neutral-100'
                                            : 'bg-black/[0.12] dark:bg-white/[0.16]'), style: {
                                            height: `${Math.max(12, Math.min(100, point))}%`,
                                            animationDelay: `${index * 30}ms`,
                                        } }, index))) }))] }), insight.change !== undefined && (_jsxs("p", { className: cn('mt-1.5 flex items-center gap-1 font-mono text-[10.5px] tabular-nums', positive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-red-600/90 dark:text-red-400/90'), children: [positive ? _jsx(TrendingUp, { className: "size-3" }) : _jsx(TrendingDown, { className: "size-3" }), positive ? '+' : '', insight.change, "%"] })), insight.note && (_jsxs("p", { className: "mt-2 flex items-start gap-1.5 border-t border-black/[0.05] pt-2 text-[11.5px] leading-[1.5] text-neutral-500 dark:border-white/[0.06] dark:text-neutral-400", children: [_jsx(Sparkles, { className: "mt-0.5 size-3 shrink-0 text-neutral-400 dark:text-neutral-500" }), insight.note] }))] }, insight.id));
            })] }));
}
export default InsightCards;
