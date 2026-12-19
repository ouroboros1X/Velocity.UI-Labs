// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Check, FileCode2, X } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-pop { 0% { opacity: 0; transform: scale(0.85) } 100% { opacity: 1; transform: none } }
`;
const LINE_STYLES = {
    context: 'text-neutral-500 dark:text-neutral-500',
    add: 'bg-emerald-500/[0.08] text-emerald-800 dark:text-emerald-300',
    remove: 'bg-red-500/[0.07] text-red-700/80 dark:text-red-400/80',
};
const LINE_SIGNS = { context: ' ', add: '+', remove: '-' };
export function DiffView({ diffs, onAccept, onReject, variant = 'Default', className }) {
    const [decided, setDecided] = useState({});
    function decide(id, decision) {
        setDecided((previous) => ({ ...previous, [id]: decision }));
        (decision === 'accepted' ? onAccept : onReject)?.(id);
    }
    return (_jsxs("div", { className: cn('w-full max-w-[500px] space-y-2.5', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), diffs.map((diff) => {
                const decision = decided[diff.id];
                return (_jsxs("div", { className: cn('overflow-hidden rounded-xl border border-black/[0.07] bg-white transition-opacity duration-200 dark:border-white/[0.08] dark:bg-[#0B0B0D]', decision === 'rejected' && 'opacity-45'), children: [_jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-black/[0.06] px-3 py-2 dark:border-white/[0.07]", children: [_jsxs("span", { className: "flex min-w-0 items-center gap-1.5", children: [_jsx(FileCode2, { className: "size-3.5 shrink-0 text-neutral-400 dark:text-neutral-500" }), _jsx("span", { className: "truncate font-mono text-[11.5px] font-medium text-neutral-800 dark:text-neutral-200", children: diff.path })] }), _jsxs("span", { className: "flex shrink-0 items-center gap-2", children: [_jsxs("span", { className: "font-mono text-[10.5px] tabular-nums", children: [_jsxs("span", { className: "text-emerald-600 dark:text-emerald-400", children: ["+", diff.additions] }), ' ', _jsxs("span", { className: "text-red-600/80 dark:text-red-400/80", children: ["\u2212", diff.deletions] })] }), decision ? (_jsx("span", { className: cn('rounded-full px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wide motion-safe:animate-[su-pop_200ms_cubic-bezier(0.23,1,0.32,1)_both]', decision === 'accepted'
                                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                                : 'bg-black/[0.05] text-neutral-500 dark:bg-white/[0.07] dark:text-neutral-400'), children: decision })) : (_jsxs("span", { className: "flex gap-1", children: [_jsx("button", { type: "button", "aria-label": `Reject changes to ${diff.path}`, onClick: () => decide(diff.id, 'rejected'), className: "grid size-6 place-items-center rounded-md text-neutral-400 transition-[color,background-color,transform] duration-150 hover:bg-black/[0.04] hover:text-neutral-700 active:scale-[0.9] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200", children: _jsx(X, { className: "size-3" }) }), _jsx("button", { type: "button", "aria-label": `Accept changes to ${diff.path}`, onClick: () => decide(diff.id, 'accepted'), className: "grid size-6 place-items-center rounded-md bg-neutral-900 text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.9] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-100 dark:text-neutral-900", children: _jsx(Check, { className: "size-3" }) })] }))] })] }), variant === 'Default' && (_jsx("div", { className: "overflow-x-auto py-1.5", children: diff.lines.map((line, index) => (_jsxs("div", { className: cn('flex whitespace-nowrap px-3 font-mono text-[11px] leading-[1.8]', LINE_STYLES[line.type]), children: [_jsx("span", { "aria-hidden": true, className: "mr-2.5 w-3 select-none opacity-60", children: LINE_SIGNS[line.type] }), line.text] }, index))) }))] }, diff.id));
            })] }));
}
export default DiffView;
