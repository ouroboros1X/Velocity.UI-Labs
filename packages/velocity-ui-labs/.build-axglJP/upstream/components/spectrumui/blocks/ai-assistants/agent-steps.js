// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, ChevronDown, CircleDashed, X } from 'lucide-react';
import { cn } from "../../../../lib/utils.js";
const KEYFRAMES = `
@keyframes su-pop { 0% { opacity: 0; transform: scale(0.85) } 100% { opacity: 1; transform: none } }
`;
const STATUS_STYLES = {
    pending: 'bg-neutral-300 dark:bg-neutral-600',
    running: 'bg-sky-500/80 motion-safe:animate-pulse',
    success: 'bg-emerald-500/80',
    error: 'bg-red-500/80',
    cancelled: 'bg-neutral-400 dark:bg-neutral-500',
};
function duration(step) {
    if (!step.startedAt || !step.completedAt)
        return null;
    return `${((step.completedAt - step.startedAt) / 1000).toFixed(1)}s`;
}
export function AgentSteps({ steps, variant = 'Default', className }) {
    return (_jsxs("ol", { className: cn('w-full max-w-[480px] text-[13px]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), steps.map((step, index) => (_jsx(StepRow, { step: step, last: index === steps.length - 1, compact: variant === 'Compact' }, step.id)))] }));
}
function StepRow({ step, last, compact }) {
    const [open, setOpen] = useState(false);
    const elapsed = duration(step);
    const expandable = !compact && Boolean(step.result || step.children?.length);
    return (_jsxs("li", { className: "relative flex gap-3", children: [_jsxs("div", { className: "flex flex-col items-center", children: [_jsx("span", { className: "grid size-5 shrink-0 place-items-center", children: step.status === 'success' ? (_jsx("span", { className: "grid size-4 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both] dark:text-emerald-400", children: _jsx(Check, { className: "size-2.5", strokeWidth: 3 }) })) : step.status === 'error' ? (_jsx("span", { className: "grid size-4 place-items-center rounded-full bg-red-500/15 text-red-600 motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both] dark:text-red-400", children: _jsx(X, { className: "size-2.5", strokeWidth: 3 }) })) : step.status === 'pending' ? (_jsx(CircleDashed, { className: "size-3.5 text-neutral-300 dark:text-neutral-600" })) : (_jsx("span", { className: cn('size-2 rounded-full', STATUS_STYLES[step.status]) })) }), !last && _jsx("span", { className: "w-px flex-1 bg-black/[0.07] dark:bg-white/[0.08]" })] }), _jsxs("div", { className: cn('min-w-0 flex-1', last ? 'pb-0' : compact ? 'pb-2.5' : 'pb-4'), children: [_jsxs("button", { type: "button", onClick: expandable ? () => setOpen((o) => !o) : undefined, "aria-expanded": expandable ? open : undefined, className: cn('flex w-full items-center gap-2 text-left', expandable &&
                            'rounded transition-transform duration-150 active:scale-[0.995] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400'), children: [_jsx("span", { className: "font-mono text-[12px] font-medium text-neutral-800 dark:text-neutral-200", children: step.name }), step.status === 'running' && (_jsx("span", { className: "font-mono text-[10.5px] uppercase tracking-wide text-sky-600 dark:text-sky-400", children: "running" })), step.status === 'pending' && (_jsx("span", { className: "font-mono text-[10.5px] uppercase tracking-wide text-neutral-400 dark:text-neutral-600", children: "queued" })), _jsxs("span", { className: "ml-auto flex shrink-0 items-center gap-1.5", children: [elapsed && (_jsx("span", { className: "font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: elapsed })), expandable && (_jsx(ChevronDown, { className: cn('size-3 text-neutral-400 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', open && 'rotate-180') }))] })] }), !compact && step.args && (_jsx("p", { className: "mt-1 truncate font-mono text-[11px] text-neutral-400 dark:text-neutral-600", children: JSON.stringify(step.args) })), expandable && (_jsx("div", { className: "grid transition-[grid-template-rows] duration-[240ms] ease-[cubic-bezier(0.32,0.72,0,1)]", style: { gridTemplateRows: open ? '1fr' : '0fr' }, children: _jsxs("div", { className: "overflow-hidden", children: [step.result && (_jsx("p", { className: "mt-2 rounded-lg bg-black/[0.03] px-2.5 py-2 text-[12px] leading-[1.6] text-neutral-600 dark:bg-white/[0.04] dark:text-neutral-400", children: step.result })), step.children && step.children.length > 0 && (_jsx("div", { className: "mt-2 grid gap-1.5 sm:grid-cols-2", children: step.children.map((child) => (_jsxs("div", { className: "rounded-lg border border-black/[0.06] px-2.5 py-2 dark:border-white/[0.07]", children: [_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: cn('size-1.5 rounded-full', STATUS_STYLES[child.status]) }), _jsx("span", { className: "truncate font-mono text-[11px] font-medium text-neutral-700 dark:text-neutral-300", children: child.name }), child.parallel && (_jsx("span", { className: "ml-auto font-mono text-[9px] uppercase tracking-wide text-neutral-400 dark:text-neutral-600", children: "parallel" }))] }), child.result && (_jsx("p", { className: "mt-1 text-[11px] leading-[1.5] text-neutral-500 dark:text-neutral-500", children: child.result }))] }, child.id))) }))] }) }))] })] }));
}
export default AgentSteps;
