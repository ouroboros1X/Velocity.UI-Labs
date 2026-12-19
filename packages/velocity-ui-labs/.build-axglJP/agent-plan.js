// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ArrowRight, Check, GripVertical } from 'lucide-react';
import { cn } from "./utils.js";
export function AgentPlan({ title = 'Proposed plan', steps, runLabel = 'Run plan', onRun, variant = 'Default', className, }) {
    const [disabled, setDisabled] = useState(new Set());
    const compact = variant === 'Compact';
    const enabledCount = steps.length - disabled.size;
    function toggle(id) {
        setDisabled((previous) => {
            const next = new Set(previous);
            if (next.has(id))
                next.delete(id);
            else
                next.add(id);
            return next;
        });
    }
    return (_jsxs("div", { className: cn('w-full max-w-[440px] rounded-2xl border border-black/[0.08] bg-white shadow-xs dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: [_jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.07]", children: [_jsx("h3", { className: "text-[13px] font-semibold tracking-[-0.1px] text-neutral-900 dark:text-neutral-50", children: title }), _jsxs("span", { className: "font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: [enabledCount, "/", steps.length, " steps"] })] }), _jsx("ol", { className: cn('px-2 py-1.5', compact ? 'space-y-0' : 'space-y-0.5'), children: steps.map((step, index) => {
                    const off = disabled.has(step.id);
                    return (_jsx("li", { children: _jsxs("button", { type: "button", role: "checkbox", "aria-checked": !off, onClick: () => toggle(step.id), className: cn('group flex w-full items-start gap-2.5 rounded-lg px-2 text-left transition-[background-color,opacity] duration-150', compact ? 'py-1.5' : 'py-2', 'hover:bg-black/[0.03] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.04]', off && 'opacity-45'), children: [_jsx(GripVertical, { className: "mt-0.5 size-3 shrink-0 text-neutral-200 opacity-0 transition-opacity duration-150 [@media(hover:hover)]:group-hover:opacity-100 dark:text-neutral-700" }), _jsx("span", { "aria-hidden": true, className: cn('mt-px grid size-4 shrink-0 place-items-center rounded-[5px] border transition-colors duration-150', off
                                        ? 'border-neutral-300 dark:border-neutral-600'
                                        : 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'), children: _jsx(Check, { className: cn('size-2.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', off ? 'scale-0' : 'scale-100'), strokeWidth: 3 }) }), _jsxs("span", { className: "min-w-0", children: [_jsxs("span", { className: cn('block font-medium text-neutral-800 dark:text-neutral-200', compact ? 'text-[12.5px]' : 'text-[13px]', off && 'line-through decoration-neutral-300 dark:decoration-neutral-600'), children: [_jsx("span", { className: "mr-1.5 font-mono text-[10.5px] font-normal tabular-nums text-neutral-400 dark:text-neutral-600", children: String(index + 1).padStart(2, '0') }), step.title] }), !compact && step.detail && (_jsx("span", { className: "mt-0.5 block text-[11.5px] leading-[1.5] text-neutral-500 dark:text-neutral-500", children: step.detail }))] })] }) }, step.id));
                }) }), _jsx("div", { className: "border-t border-black/[0.06] px-3 py-2.5 dark:border-white/[0.07]", children: _jsxs("button", { type: "button", disabled: enabledCount === 0, onClick: () => onRun?.(steps.filter((step) => !disabled.has(step.id)).map((step) => step.id)), className: "group flex w-full items-center justify-center gap-1.5 rounded-lg bg-neutral-900 py-2 text-[12.5px] font-medium text-white transition-[transform,opacity] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] disabled:opacity-30 dark:bg-neutral-100 dark:text-neutral-900", children: [runLabel, _jsx(ArrowRight, { className: "size-3.5 transition-transform duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5" })] }) })] }));
}
export default AgentPlan;
