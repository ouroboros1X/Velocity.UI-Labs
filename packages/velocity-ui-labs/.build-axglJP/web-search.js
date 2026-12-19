// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Search } from 'lucide-react';
import { cn } from "./utils.js";
export function WebSearch({ query, results, moreCount = 0, variant = 'Default', className, }) {
    const compact = variant === 'Compact';
    return (_jsxs("div", { className: cn('w-full max-w-[440px] text-[13px]', className), children: [_jsxs("div", { className: "flex items-center gap-2 text-neutral-500 dark:text-neutral-400", children: [_jsx(Search, { className: "size-3.5" }), _jsx("span", { className: "font-mono text-[12px]", children: query })] }), _jsx("ul", { className: cn('mt-3 border-l border-black/[0.07] pl-4 dark:border-white/[0.08]', compact ? 'space-y-1.5' : 'space-y-2.5'), children: results.map((result) => {
                    const reading = result.state === 'reading';
                    return (_jsxs("li", { className: cn('transition-opacity duration-200', result.state === 'idle' && 'opacity-45'), children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { "aria-hidden": true, className: "grid size-4 shrink-0 place-items-center rounded-full bg-black/[0.05] font-mono text-[8.5px] font-semibold uppercase text-neutral-500 dark:bg-white/[0.08] dark:text-neutral-400", children: result.domain.charAt(0) }), _jsx("span", { className: cn('truncate font-medium text-neutral-800 dark:text-neutral-200', compact ? 'text-[12px]' : 'text-[12.5px]'), children: result.title }), _jsx("span", { className: "shrink-0 font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: result.domain }), reading && (_jsx("span", { className: "ml-auto shrink-0 rounded-full bg-sky-500/10 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wide text-sky-700 motion-safe:animate-pulse dark:text-sky-400", children: "reading" })), result.state === 'read' && (_jsx("span", { className: "ml-auto shrink-0 font-mono text-[9px] uppercase tracking-wide text-neutral-400 dark:text-neutral-600", children: "read" }))] }), !compact && result.snippet && (_jsx("p", { className: "ml-6 mt-0.5 line-clamp-1 text-[11.5px] leading-[1.5] text-neutral-500 dark:text-neutral-500", children: result.snippet }))] }, result.id));
                }) }), moreCount > 0 && (_jsxs("p", { className: "ml-4 mt-2 pl-6 font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: ["+", moreCount, " more"] }))] }));
}
export default WebSearch;
