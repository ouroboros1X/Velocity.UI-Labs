// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyMeter, EmptyPanel, EmptyState, IconArrowRight, IconGraph, IconTimeCircle, SPRING_ENTRANCE, SPRING_FLUID, VIEWPORT, } from "./empty-state-kit.js";
const HISTORY = [0.22, 0.31, 0.4, 0.58, 0.72, 0.88, 1];
export function QuotaEmpty({ panelTitle = 'API usage', title = 'Monthly limit reached', description = 'Requests are being rejected with a 429 until the window resets. Upgrading lifts the ceiling straight away — nothing needs redeploying.', used = 10000, limit = 10000, unit = 'requests', resetsIn = '6 days', history = HISTORY, upgradeLabel = 'Upgrade plan', onUpgrade, variant = 'Reached', className, }) {
    const reduced = useReducedMotion();
    const approaching = variant === 'Approaching';
    const value = approaching ? 0.82 : Math.min(1, used / limit);
    const shown = approaching ? Math.round(limit * 0.82) : used;
    return (_jsx(EmptyPanel, { title: panelTitle, meta: `${shown.toLocaleString('en-US')} / ${limit.toLocaleString('en-US')} ${unit}`, className: className, children: _jsx(EmptyState, { icon: _jsx(IconGraph, {}), backdrop: "bars", tone: approaching ? 'caution' : 'critical', title: approaching ? 'Close to the monthly limit' : title, description: approaching
                ? 'At this rate the limit lands before the window resets. Raising it now avoids a 429 in the middle of a workday.'
                : description, actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { onClick: onUpgrade, trailing: _jsx(IconArrowRight, {}), children: upgradeLabel }), _jsx(EmptyAction, { emphasis: "quiet", children: "See usage breakdown" })] }), footnote: _jsxs("span", { className: "inline-flex items-center gap-1.5", children: [_jsx("span", { className: "text-neutral-400 [&_svg]:size-3.5 dark:text-neutral-500", children: _jsx(IconTimeCircle, {}) }), "Window resets in ", resetsIn] }), children: _jsxs("div", { className: "w-full max-w-[400px] text-left", children: [_jsxs("div", { className: "mb-2 flex items-baseline justify-between", children: [_jsxs("span", { className: "font-mono text-[13px] tabular-nums text-neutral-900 dark:text-neutral-50", children: [shown.toLocaleString('en-US'), _jsxs("span", { className: "text-neutral-600 dark:text-neutral-400", children: [' ', "/ ", limit.toLocaleString('en-US')] })] }), _jsxs("span", { className: cn('font-mono text-[12.5px] tabular-nums', approaching
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-red-600 dark:text-red-400'), children: [Math.round(value * 100), "%"] })] }), _jsx(EmptyMeter, { value: value, tone: approaching ? 'caution' : 'critical' }), _jsx("div", { className: "mt-4 flex h-16 items-end gap-2", children: history.map((day, index) => (_jsx(motion.span, { initial: { scaleY: 0 }, whileInView: { scaleY: Math.max(0.06, approaching ? day * 0.82 : day) }, viewport: VIEWPORT, transition: reduced ? { duration: 0 } : { ...SPRING_ENTRANCE, delay: 0.24 + index * 0.04 }, style: { originY: 1 }, className: cn('h-full flex-1 rounded-[3px]', index === history.length - 1 && !approaching
                                ? 'bg-red-500'
                                : 'bg-neutral-200 dark:bg-white/[0.16]') }, index))) }), _jsx(motion.p, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 6 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.15 } : { ...SPRING_FLUID, delay: 0.5 }, className: "mt-1.5 text-[12px] text-neutral-600 dark:text-neutral-400", children: "last 7 days" })] }) }) }));
}
