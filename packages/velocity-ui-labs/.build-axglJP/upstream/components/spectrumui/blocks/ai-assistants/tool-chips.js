// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from "../../../../lib/utils.js";
const DOT = {
    pending: 'bg-neutral-300 dark:bg-neutral-600',
    running: 'bg-sky-500/80 motion-safe:animate-pulse',
    success: 'bg-emerald-500/80',
    error: 'bg-red-500/80',
    cancelled: 'bg-neutral-400 dark:bg-neutral-500',
};
function duration(call) {
    if (!call.startedAt || !call.completedAt)
        return null;
    return `${((call.completedAt - call.startedAt) / 1000).toFixed(1)}s`;
}
export function ToolChips({ calls, variant = 'Row', className }) {
    const [openId, setOpenId] = useState(null);
    const open = calls.find((call) => call.id === openId);
    return (_jsxs("div", { className: cn('w-full max-w-[480px]', className), children: [_jsx("div", { className: cn('flex gap-1.5', variant === 'Stack' ? 'flex-col' : 'flex-wrap'), children: calls.map((call) => {
                    const active = call.id === openId;
                    const elapsed = duration(call);
                    return (_jsxs("button", { type: "button", "aria-expanded": active, onClick: () => setOpenId(active ? null : call.id), className: cn('flex items-center gap-2 rounded-lg border py-1.5 pl-2.5 pr-3 text-left', 'transition-[border-color,background-color,transform] duration-150 active:scale-[0.98]', 'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400', active
                            ? 'border-black/[0.16] bg-black/[0.03] dark:border-white/[0.22] dark:bg-white/[0.05]'
                            : 'border-black/[0.07] hover:border-black/[0.14] dark:border-white/[0.08] dark:hover:border-white/[0.16]', variant === 'Stack' && 'w-full'), children: [_jsx("span", { className: cn('size-1.5 shrink-0 rounded-full', DOT[call.status]) }), _jsx("span", { className: "truncate font-mono text-[11.5px] font-medium text-neutral-700 dark:text-neutral-300", children: call.name }), call.status === 'running' ? (_jsx("span", { className: "ml-auto shrink-0 font-mono text-[10px] uppercase tracking-wide text-sky-600 dark:text-sky-400", children: "running" })) : elapsed ? (_jsx("span", { className: "ml-auto shrink-0 font-mono text-[10px] tabular-nums text-neutral-400 dark:text-neutral-600", children: elapsed })) : null] }, call.id));
                }) }), _jsx("div", { className: "grid transition-[grid-template-rows] duration-[240ms] ease-[cubic-bezier(0.32,0.72,0,1)]", style: { gridTemplateRows: open?.result ? '1fr' : '0fr' }, children: _jsx("div", { className: "overflow-hidden", children: open?.result && (_jsxs("div", { className: "mt-2 rounded-lg bg-black/[0.03] px-3 py-2.5 dark:bg-white/[0.04]", children: [open.args && (_jsx("p", { className: "mb-1.5 truncate font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: JSON.stringify(open.args) })), _jsx("p", { className: "text-[12.5px] leading-[1.6] text-neutral-600 dark:text-neutral-400", children: open.result })] })) }) })] }));
}
export default ToolChips;
