// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-pop { 0% { opacity: 0; transform: scale(0.85) } 100% { opacity: 1; transform: none } }
@keyframes su-msg-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
`;
export function ApprovalCard({ title = 'Send carrier notice?', description = 'A formal SLA-breach notice to Meridian Lines for the Rotterdam–Felixstowe lane, citing 2.3 days over contracted transit.', meta = 'drafted by agent · draft_carrier_notice', approveLabel = 'Approve & send', rejectLabel = 'Dismiss', decision: decisionProp, onDecide, className, }) {
    const [decisionState, setDecisionState] = useState(null);
    const decision = decisionProp !== undefined ? decisionProp : decisionState;
    function decide(next) {
        setDecisionState(next);
        onDecide?.(next);
    }
    return (_jsxs("div", { className: cn('w-full max-w-[420px] rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), decision ? (_jsxs("div", { className: "flex flex-col items-center py-4 text-center motion-safe:animate-[su-msg-in_240ms_cubic-bezier(0.23,1,0.32,1)_both]", children: [_jsx("span", { className: cn('grid size-8 place-items-center rounded-full motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both]', decision === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : 'bg-neutral-500/10 text-neutral-500 dark:text-neutral-400'), children: decision === 'approved' ? (_jsx(Check, { className: "size-4", strokeWidth: 2.5 })) : (_jsx(X, { className: "size-4", strokeWidth: 2.5 })) }), _jsx("p", { className: "mt-2.5 text-[13.5px] font-medium text-neutral-900 dark:text-neutral-50", children: decision === 'approved' ? 'Approved — notice queued' : 'Dismissed' }), _jsx("p", { className: "mt-1 font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: meta })] })) : (_jsxs(_Fragment, { children: [_jsx("h3", { className: "text-[14px] font-semibold tracking-[-0.1px] text-neutral-900 dark:text-neutral-50", children: title }), _jsx("p", { className: "mt-1.5 text-[13px] leading-[1.6] text-neutral-500 dark:text-neutral-400", children: description }), _jsx("p", { className: "mt-2.5 font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: meta }), _jsxs("div", { className: "mt-4 flex items-center justify-end gap-2", children: [_jsx("button", { type: "button", onClick: () => decide('rejected'), className: "rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-neutral-500 transition-[color,background-color,transform] duration-150 hover:bg-black/[0.04] hover:text-neutral-800 active:scale-[0.97] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200", children: rejectLabel }), _jsx("button", { type: "button", onClick: () => decide('approved'), className: "rounded-lg bg-neutral-900 px-3 py-1.5 text-[12.5px] font-medium text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:bg-neutral-100 dark:text-neutral-900", children: approveLabel })] })] }))] }));
}
export default ApprovalCard;
