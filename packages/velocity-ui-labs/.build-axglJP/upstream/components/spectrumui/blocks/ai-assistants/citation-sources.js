// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../../../../lib/utils.js";
export function CitationSources({ text, citations, variant = 'Inline', className, }) {
    const byIndex = new Map(citations.map((citation) => [citation.index, citation]));
    const parts = text.split(/(\[\d+\])/g).filter(Boolean);
    return (_jsxs("div", { className: cn('w-full max-w-[520px] text-[13.5px]', className), children: [_jsx("p", { className: "leading-[1.7] text-neutral-700 dark:text-neutral-300", children: parts.map((part, index) => {
                    const match = /^\[(\d+)\]$/.exec(part);
                    if (!match)
                        return _jsx("span", { children: part }, index);
                    const citation = byIndex.get(Number(match[1]));
                    if (!citation)
                        return _jsx("span", { children: part }, index);
                    return _jsx(CitationMarker, { citation: citation }, index);
                }) }), variant === 'Footnotes' && (_jsx("ol", { className: "mt-4 space-y-2 border-t border-black/[0.06] pt-3 dark:border-white/[0.07]", children: citations.map((citation) => (_jsxs("li", { className: "flex gap-2.5 text-[12.5px] leading-[1.55]", children: [_jsx("span", { className: "grid size-[16px] shrink-0 translate-y-0.5 place-items-center rounded bg-black/[0.06] font-mono text-[9px] font-semibold text-neutral-600 dark:bg-white/[0.08] dark:text-neutral-300", children: citation.index }), _jsxs("span", { className: "min-w-0", children: [_jsx("span", { className: "font-medium text-neutral-800 dark:text-neutral-200", children: citation.title }), _jsx("span", { className: "ml-1.5 font-mono text-[10.5px] text-neutral-400 dark:text-neutral-600", children: new URL(citation.url).hostname }), citation.snippet && (_jsx("span", { className: "mt-0.5 block text-neutral-500 dark:text-neutral-400", children: citation.snippet }))] })] }, citation.id))) }))] }));
}
function CitationMarker({ citation }) {
    return (_jsxs("span", { className: "group/cite relative inline-block", children: [_jsx("button", { type: "button", "aria-label": `Source ${citation.index}: ${citation.title}`, className: "mx-0.5 inline-grid size-[15px] -translate-y-1 place-items-center rounded bg-black/[0.07] font-mono text-[9px] font-semibold text-neutral-600 transition-[background-color,color,transform] duration-150 hover:bg-neutral-900 hover:text-white active:scale-[0.9] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-white/[0.1] dark:text-neutral-300 dark:hover:bg-neutral-100 dark:hover:text-neutral-900", children: citation.index }), _jsxs("span", { role: "tooltip", className: cn('pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 w-60 -translate-x-1/2 rounded-xl border border-black/[0.08] bg-white p-3 text-left shadow-lg dark:border-white/[0.1] dark:bg-neutral-900', 'origin-bottom scale-[0.97] opacity-0 blur-[2px] transition-[opacity,transform,filter] duration-[140ms] ease-[cubic-bezier(0.23,1,0.32,1)]', 'group-hover/cite:scale-100 group-hover/cite:opacity-100 group-hover/cite:blur-0', 'group-focus-within/cite:scale-100 group-focus-within/cite:opacity-100 group-focus-within/cite:blur-0'), children: [_jsx("span", { className: "block text-[12px] font-medium leading-snug text-neutral-900 dark:text-neutral-100", children: citation.title }), _jsx("span", { className: "mt-0.5 block font-mono text-[10px] text-neutral-400 dark:text-neutral-500", children: new URL(citation.url).hostname }), citation.snippet && (_jsx("span", { className: "mt-1.5 block text-[11.5px] leading-[1.55] text-neutral-500 dark:text-neutral-400", children: citation.snippet }))] })] }));
}
export default CitationSources;
