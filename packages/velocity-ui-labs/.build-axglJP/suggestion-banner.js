// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-pop { 0% { opacity: 0; transform: scale(0.85) } 100% { opacity: 1; transform: none } }
@keyframes su-msg-in { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
`;
export function SuggestionBanner({ suggestion = 'Flag Meridian Lines in the weekly carrier report', detail = 'Based on the SLA breach found on the Rotterdam–Felixstowe lane.', applyLabel = 'Apply', state: stateProp, onApply, onDismiss, variant = 'Inline', className, }) {
    const [stateState, setStateState] = useState('open');
    const state = stateProp !== undefined ? stateProp : stateState;
    function apply() {
        setStateState('applied');
        onApply?.();
    }
    function dismiss() {
        setStateState('dismissed');
        onDismiss?.();
    }
    if (state === 'dismissed')
        return null;
    if (state === 'applied') {
        return (_jsxs("div", { role: "status", className: cn('flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-[12.5px] font-medium text-emerald-700 motion-safe:animate-[su-msg-in_240ms_cubic-bezier(0.23,1,0.32,1)_both] dark:text-emerald-400', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsx(Check, { className: "size-3.5 motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both]", strokeWidth: 2.5 }), "Applied \u2014 ", suggestion.charAt(0).toLowerCase() + suggestion.slice(1)] }));
    }
    return (_jsxs("div", { className: cn('flex w-full max-w-[480px] items-start gap-2.5 rounded-xl border border-black/[0.08] bg-white py-2.5 pl-3 pr-2 dark:border-white/[0.09] dark:bg-[#0B0B0D]', variant === 'Floating' && 'shadow-lg', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsx(Sparkles, { className: "mt-0.5 size-3.5 shrink-0 text-neutral-400 dark:text-neutral-500" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-[12.5px] font-medium leading-snug text-neutral-900 dark:text-neutral-100", children: suggestion }), detail && (_jsx("p", { className: "mt-0.5 text-[11.5px] leading-[1.55] text-neutral-500 dark:text-neutral-400", children: detail }))] }), _jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [_jsx("button", { type: "button", "aria-label": "Dismiss suggestion", onClick: dismiss, className: "grid size-7 place-items-center rounded-md text-neutral-400 transition-[color,background-color,transform] duration-150 hover:bg-black/[0.04] hover:text-neutral-700 active:scale-[0.9] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200", children: _jsx(X, { className: "size-3.5" }) }), _jsx("button", { type: "button", onClick: apply, className: "rounded-lg bg-neutral-900 px-2.5 py-1.5 text-[12px] font-medium text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-100 dark:text-neutral-900", children: applyLabel })] })] }));
}
export default SuggestionBanner;
