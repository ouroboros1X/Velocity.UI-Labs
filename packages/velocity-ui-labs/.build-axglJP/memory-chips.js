// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Brain, Plus, X } from 'lucide-react';
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-msg-in { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }
`;
export function MemoryChips({ memories: memoriesProp, title = 'Assistant memory', onRemove, onAdd, variant = 'Panel', className, }) {
    const [removed, setRemoved] = useState(new Set());
    const memories = memoriesProp.filter((memory) => !removed.has(memory.id));
    function remove(id) {
        setRemoved((previous) => new Set(previous).add(id));
        onRemove?.(id);
    }
    const chips = (_jsxs("ul", { className: "flex flex-wrap gap-1.5", children: [memories.map((memory, index) => (_jsx("li", { className: "motion-safe:animate-[su-msg-in_240ms_cubic-bezier(0.23,1,0.32,1)_both]", style: { animationDelay: `${Math.min(index, 5) * 40}ms` }, children: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white py-1 pl-2.5 pr-1 text-[12px] text-neutral-700 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-neutral-300", children: [memory.fact, _jsx("button", { type: "button", "aria-label": `Forget: ${memory.fact}`, onClick: () => remove(memory.id), className: "grid size-4 place-items-center rounded-full text-neutral-400 transition-[color,background-color,transform] duration-150 hover:bg-black/[0.06] hover:text-neutral-700 active:scale-[0.85] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.1] dark:hover:text-neutral-200", children: _jsx(X, { className: "size-2.5" }) })] }) }, memory.id))), onAdd && (_jsx("li", { children: _jsxs("button", { type: "button", onClick: onAdd, className: "flex items-center gap-1 rounded-full border border-dashed border-black/[0.14] px-2.5 py-1 text-[12px] text-neutral-400 transition-[color,border-color,transform] duration-150 hover:border-black/[0.24] hover:text-neutral-700 active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-white/[0.16] dark:text-neutral-500 dark:hover:border-white/[0.28] dark:hover:text-neutral-300", children: [_jsx(Plus, { className: "size-3" }), "Add"] }) }))] }));
    if (variant === 'Row') {
        return (_jsxs("div", { className: cn('w-full max-w-[500px]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), chips] }));
    }
    return (_jsxs("div", { className: cn('w-full max-w-[440px] rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { className: "mb-3 flex items-center justify-between gap-3", children: [_jsxs("span", { className: "flex items-center gap-2", children: [_jsx(Brain, { className: "size-3.5 text-neutral-400 dark:text-neutral-500" }), _jsx("h3", { className: "text-[13px] font-semibold tracking-[-0.1px] text-neutral-900 dark:text-neutral-50", children: title })] }), _jsxs("span", { className: "font-mono text-[10.5px] tabular-nums text-neutral-400 dark:text-neutral-600", children: [memories.length, " saved"] })] }), memories.length > 0 ? (chips) : (_jsx("p", { className: "py-2 text-[12.5px] text-neutral-400 dark:text-neutral-500", children: "Nothing saved yet \u2014 the assistant remembers facts you confirm." }))] }));
}
export default MemoryChips;
