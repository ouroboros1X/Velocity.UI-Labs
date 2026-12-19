// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-msg-in { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
`;
export function InlineEdit({ before, selection, after, suggestion, actionLabel = 'Tighten this', phase: phaseProp, onAccept, onReject, className, }) {
    const [phaseState, setPhaseState] = useState('selected');
    const phase = phaseProp !== undefined ? phaseProp : phaseState;
    function accept() {
        setPhaseState('accepted');
        onAccept?.();
    }
    function reject() {
        setPhaseState('selected');
        onReject?.();
    }
    return (_jsxs("div", { className: cn('w-full max-w-[480px] text-[13.5px]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("p", { className: "leading-[1.75] text-neutral-700 dark:text-neutral-300", children: [before, phase === 'accepted' ? (_jsx("span", { className: "rounded bg-emerald-500/10 px-0.5 text-neutral-900 motion-safe:animate-[su-msg-in_240ms_cubic-bezier(0.23,1,0.32,1)_both] dark:text-neutral-100", children: suggestion })) : (_jsxs("span", { className: "group/edit relative inline", children: [_jsx("span", { className: "rounded bg-sky-500/15 px-0.5 dark:bg-sky-400/20", children: selection }), phase === 'selected' && (_jsx("span", { className: "absolute left-1/2 top-full z-10 mt-1.5 -translate-x-1/2 motion-safe:animate-[su-msg-in_200ms_cubic-bezier(0.23,1,0.32,1)_both]", children: _jsxs("button", { type: "button", onClick: () => setPhaseState('reviewing'), className: "flex items-center gap-1.5 whitespace-nowrap rounded-full border border-black/[0.08] bg-white py-1 pl-2 pr-2.5 text-[11.5px] font-medium text-neutral-700 shadow-md transition-transform duration-150 active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-white/[0.1] dark:bg-neutral-900 dark:text-neutral-200", children: [_jsx(Sparkles, { className: "size-3 text-neutral-400 dark:text-neutral-500" }), actionLabel] }) }))] })), after] }), phase === 'reviewing' && (_jsxs("div", { className: "mt-8 rounded-xl border border-black/[0.08] bg-white p-3 shadow-xs motion-safe:animate-[su-msg-in_240ms_cubic-bezier(0.23,1,0.32,1)_both] dark:border-white/[0.09] dark:bg-[#0B0B0D]", children: [_jsx("p", { className: "font-mono text-[10px] font-medium uppercase tracking-[0.07em] text-neutral-400 dark:text-neutral-600", children: "Suggestion" }), _jsxs("p", { className: "mt-2 leading-[1.7]", children: [_jsx("del", { className: "rounded bg-red-500/10 px-0.5 text-neutral-400 line-through decoration-red-400/50 dark:text-neutral-500", children: selection }), ' ', _jsx("ins", { className: "rounded bg-emerald-500/10 px-0.5 text-neutral-900 no-underline dark:text-neutral-100", children: suggestion })] }), _jsxs("div", { className: "mt-3 flex items-center justify-end gap-1.5", children: [_jsx("button", { type: "button", "aria-label": "Reject suggestion", onClick: reject, className: "grid size-7 place-items-center rounded-lg text-neutral-400 transition-[color,background-color,transform] duration-150 hover:bg-black/[0.04] hover:text-neutral-700 active:scale-[0.92] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200", children: _jsx(X, { className: "size-3.5" }) }), _jsx("button", { type: "button", "aria-label": "Accept suggestion", onClick: accept, className: "grid size-7 place-items-center rounded-lg bg-neutral-900 text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.92] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-100 dark:text-neutral-900", children: _jsx(Check, { className: "size-3.5" }) })] })] }))] }));
}
export default InlineEdit;
