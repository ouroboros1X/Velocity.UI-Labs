// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconArrowRight, IconShieldDone, IconTimeCircle, SPRING_FLUID, VIEWPORT, } from "./empty-state-kit.js";
const SEED = {
    label: 'Workspace created',
    detail: 'by you · Europe (Frankfurt)',
    at: 'Today, 09:14',
};
export function ActivityEmpty({ panelTitle = 'Activity', title = 'Nothing has happened yet', description = 'Deploys, key rotations, role changes and destructive actions all land here with who did them. Retention is 90 days on your plan.', seed = SEED, auditLabel = 'Open the audit log', variant = 'Timeline', className, }) {
    const reduced = useReducedMotion();
    return (_jsx(EmptyPanel, { title: panelTitle, meta: "1 event \u00B7 90 day retention", className: className, children: _jsx(EmptyState, { icon: _jsx(IconTimeCircle, {}), backdrop: "trail", medallionSize: variant === 'Compact' ? 'sm' : 'md', title: title, description: description, actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { emphasis: "secondary", trailing: _jsx(IconArrowRight, {}), children: auditLabel }), _jsx(EmptyAction, { emphasis: "quiet", children: "Export as CSV" })] }), footnote: variant === 'Compact'
                ? undefined
                : 'Events stream in live — this panel does not need a refresh.', children: variant === 'Timeline' && (_jsx("div", { className: "w-full max-w-[380px] text-left", children: _jsxs("div", { className: "relative pl-6", children: [_jsx(motion.span, { "aria-hidden": true, initial: reduced ? { opacity: 0 } : { opacity: 0, scaleY: 0 }, whileInView: { opacity: 1, scaleY: 1 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.2 } : { ...SPRING_FLUID, delay: 0.1 }, style: { originY: 1 }, className: "absolute left-[7px] top-0 h-9 w-px border-l border-dashed border-black/[0.16] dark:border-white/[0.18]" }), _jsx("p", { className: "mb-4 h-9 text-[13px] leading-[1.5] text-neutral-600 dark:text-neutral-400", children: "nothing recorded" }), _jsxs(motion.div, { initial: reduced ? { opacity: 0 } : { opacity: 0, x: -8 }, whileInView: { opacity: 1, x: 0 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.2 } : { ...SPRING_FLUID, delay: 0.16 }, className: "relative", children: [_jsx("span", { "aria-hidden": true, className: cn('absolute -left-6 top-0.5 grid size-4 place-items-center rounded-full', 'bg-white text-neutral-500 ring-1 ring-black/[0.12] [&_svg]:size-[11px]', 'dark:bg-neutral-950 dark:text-neutral-400 dark:ring-white/[0.16]'), children: _jsx(IconShieldDone, {}) }), _jsx("p", { className: "text-[14px] font-medium text-neutral-800 dark:text-neutral-100", children: seed.label }), _jsx("p", { className: "mt-0.5 text-[12.5px] text-neutral-600 dark:text-neutral-400", children: seed.detail }), _jsx("p", { className: "mt-0.5 font-mono text-[12.5px] text-neutral-600 dark:text-neutral-400", children: seed.at })] })] }) })) }) }));
}
