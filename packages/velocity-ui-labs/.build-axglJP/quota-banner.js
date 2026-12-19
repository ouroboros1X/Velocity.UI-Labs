// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import { cn } from "./utils.js";
function useCountdown(seconds) {
    const [remaining, setRemaining] = useState(seconds ?? 0);
    useEffect(() => {
        setRemaining(seconds ?? 0);
        if (!seconds)
            return;
        const t = setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
        return () => clearInterval(t);
    }, [seconds]);
    const minutes = Math.floor(remaining / 60);
    return `${minutes}:${String(remaining % 60).padStart(2, '0')}`;
}
export function QuotaBanner({ used, limit, resetsInSeconds, upgradeLabel = 'Upgrade', onUpgrade, variant = 'Banner', className, }) {
    const countdown = useCountdown(resetsInSeconds);
    const ratio = Math.min(1, used / limit);
    const exhausted = used >= limit;
    if (variant === 'Compact') {
        return (_jsxs("div", { className: cn('flex w-fit items-center gap-2.5 rounded-full border border-black/[0.08] bg-white py-1.5 pl-3 pr-1.5 text-[12px] dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: [_jsxs("span", { className: "font-mono tabular-nums text-neutral-600 dark:text-neutral-300", children: [used, "/", limit] }), _jsx("span", { "aria-hidden": true, className: "h-1 w-12 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]", children: _jsx("span", { className: cn('block h-full rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]', exhausted ? 'bg-amber-500' : 'bg-neutral-900 dark:bg-neutral-100'), style: { width: `${ratio * 100}%` } }) }), resetsInSeconds !== undefined && (_jsx("span", { className: "font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: countdown }))] }));
    }
    return (_jsxs("div", { role: "status", className: cn('flex w-full max-w-[480px] items-center gap-3 rounded-xl border py-2.5 pl-3 pr-2', exhausted
            ? 'border-amber-500/25 bg-amber-500/[0.06]'
            : 'border-black/[0.08] bg-white dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: [_jsx("span", { className: cn('grid size-7 shrink-0 place-items-center rounded-full', exhausted
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                    : 'bg-black/[0.05] text-neutral-500 dark:bg-white/[0.07] dark:text-neutral-400'), children: _jsx(Zap, { className: "size-3.5" }) }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-[12.5px] font-medium text-neutral-900 dark:text-neutral-100", children: exhausted ? 'Message limit reached' : `${limit - used} messages left today` }), _jsxs("p", { className: "mt-0.5 flex items-center gap-2 font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-500", children: [_jsx("span", { "aria-hidden": true, className: "h-1 w-16 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]", children: _jsx("span", { className: cn('block h-full rounded-full transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]', exhausted ? 'bg-amber-500' : 'bg-neutral-900 dark:bg-neutral-100'), style: { width: `${ratio * 100}%` } }) }), used, "/", limit, resetsInSeconds !== undefined && _jsxs("span", { children: ["\u00B7 resets in ", countdown] })] })] }), _jsx("button", { type: "button", onClick: onUpgrade, className: "shrink-0 rounded-lg bg-neutral-900 px-3 py-1.5 text-[12px] font-medium text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-100 dark:text-neutral-900", children: upgradeLabel })] }));
}
export default QuotaBanner;
