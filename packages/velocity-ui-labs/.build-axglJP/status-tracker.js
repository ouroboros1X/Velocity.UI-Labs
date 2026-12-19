// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Check } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-pop { 0% { opacity: 0; transform: scale(0.85) } 100% { opacity: 1; transform: none } }
`;
export function StatusTracker({ stages, activeIndex, progress = 0, detail, variant = 'Default', className, }) {
    const done = activeIndex >= stages.length;
    if (variant === 'Minimal') {
        const label = done ? 'Complete' : stages[activeIndex]?.label;
        const overall = done ? 1 : (activeIndex + progress) / stages.length;
        return (_jsxs("div", { className: cn('flex w-full max-w-[360px] items-center gap-2.5', className), children: [_jsx("span", { "aria-hidden": true, className: "h-1 flex-1 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]", children: _jsx("span", { className: "block h-full rounded-full bg-neutral-900 transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] dark:bg-neutral-100", style: { width: `${overall * 100}%` } }) }), _jsx("span", { className: "shrink-0 text-[12px] text-neutral-500 dark:text-neutral-400", children: label }), _jsxs("span", { className: "shrink-0 font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: [Math.round(overall * 100), "%"] })] }));
    }
    return (_jsxs("div", { className: cn('w-full max-w-[440px]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsx("ol", { className: "flex items-center", children: stages.map((stage, index) => {
                    const completed = index < activeIndex || done;
                    const active = index === activeIndex && !done;
                    return (_jsxs("li", { className: cn('flex items-center', index > 0 && 'flex-1'), children: [index > 0 && (_jsx("span", { "aria-hidden": true, className: "mx-1.5 h-px flex-1 overflow-hidden bg-black/[0.08] dark:bg-white/[0.1]", children: _jsx("span", { className: "block h-full bg-neutral-900 transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] dark:bg-neutral-100", style: { width: completed ? '100%' : active ? `${progress * 100}%` : '0%' } }) })), _jsxs("span", { className: "flex flex-col items-center gap-1.5", children: [_jsx("span", { className: cn('grid size-5 place-items-center rounded-full border transition-colors duration-200', completed
                                            ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900'
                                            : active
                                                ? 'border-neutral-900 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100'
                                                : 'border-black/[0.12] text-transparent dark:border-white/[0.14]'), children: completed ? (_jsx(Check, { className: "size-3 motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both]", strokeWidth: 3 })) : (_jsx("span", { className: cn('size-1.5 rounded-full', active && 'bg-current motion-safe:animate-pulse') })) }), _jsx("span", { className: cn('whitespace-nowrap font-mono text-[9.5px] uppercase tracking-wide', active || completed
                                            ? 'text-neutral-700 dark:text-neutral-300'
                                            : 'text-neutral-300 dark:text-neutral-600'), children: stage.label })] })] }, stage.id));
                }) }), detail && (_jsx("p", { className: "mt-3 text-center text-[12px] text-neutral-400 dark:text-neutral-500", role: "status", children: detail }))] }));
}
export default StatusTracker;
