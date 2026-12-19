// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../../../../lib/utils.js";
function formatTokens(count) {
    if (count < 1000)
        return `${count}`;
    return `${(count / 1000).toFixed(1)}k`;
}
export function UsageMeter({ usage, variant = 'Bar', className }) {
    const used = usage.promptTokens + usage.completionTokens;
    const ratio = Math.min(1, used / usage.contextWindow);
    const percent = Math.round(ratio * 100);
    const barColor = ratio > 0.9
        ? 'bg-red-500/80'
        : ratio > 0.75
            ? 'bg-amber-500/80'
            : 'bg-neutral-900 dark:bg-neutral-100';
    if (variant === 'Inline') {
        return (_jsxs("div", { className: cn('flex w-fit items-center gap-2.5 font-mono text-[11.5px] tabular-nums text-neutral-500 dark:text-neutral-400', className), children: [_jsx("span", { "aria-hidden": true, className: "h-1 w-16 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]", children: _jsx("span", { className: cn('block h-full rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]', barColor), style: { width: `${percent}%` } }) }), _jsxs("span", { children: [formatTokens(used), " / ", formatTokens(usage.contextWindow)] }), usage.estimatedCostUsd !== undefined && (_jsxs("span", { className: "text-neutral-400 dark:text-neutral-600", children: ["$", usage.estimatedCostUsd.toFixed(4)] }))] }));
    }
    return (_jsxs("div", { className: cn('w-full max-w-[380px]', className), children: [_jsxs("div", { className: "flex items-baseline justify-between gap-3", children: [_jsx("span", { className: "text-[12.5px] font-medium text-neutral-800 dark:text-neutral-200", children: "Context window" }), _jsxs("span", { className: "font-mono text-[11.5px] tabular-nums text-neutral-500 dark:text-neutral-400", children: [formatTokens(used), " / ", formatTokens(usage.contextWindow), " \u00B7 ", percent, "%"] })] }), _jsx("div", { role: "meter", "aria-valuemin": 0, "aria-valuemax": usage.contextWindow, "aria-valuenow": used, "aria-label": "Context window usage", className: "mt-2 h-1.5 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]", children: _jsx("span", { className: cn('block h-full rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]', barColor), style: { width: `${percent}%` } }) }), _jsxs("div", { className: "mt-2.5 flex items-center justify-between font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: [_jsxs("span", { children: ["prompt ", formatTokens(usage.promptTokens), " \u00B7 completion ", formatTokens(usage.completionTokens)] }), usage.estimatedCostUsd !== undefined && _jsxs("span", { children: ["\u2248 $", usage.estimatedCostUsd.toFixed(4)] })] })] }));
}
export default UsageMeter;
