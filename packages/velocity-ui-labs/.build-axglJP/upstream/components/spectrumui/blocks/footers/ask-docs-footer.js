// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Input } from "../../../ui/input.js";
import { cn } from "../../../../lib/utils.js";
import { IconArrowUp, IconSparkle, FooterBar } from "./footer-kit.js";
const KEYFRAMES = `
@keyframes su-ask-caret { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
@keyframes su-ask-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
@keyframes su-ask-dot { 0%, 100% { opacity: 0.25 } 50% { opacity: 1 } }
`;
export function AskDocsFooter({ socials, brand, headline = 'Ask the docs anything.', placeholder = 'How do I stream a completion?', suggestions = [], groups = [], answer, citations = [], chunk = 3, links, copyright, variant = 'Inline', className, }) {
    const [question, setQuestion] = useState('');
    const [asked, setAsked] = useState('');
    const [phase, setPhase] = useState(variant === 'Expanded' ? 'streaming' : 'idle');
    const [revealed, setRevealed] = useState(variant === 'Expanded' ? answer.length : 0);
    const inputRef = useRef(null);
    const complete = phase === 'streaming' && revealed >= answer.length;
    useEffect(() => {
        if (phase !== 'thinking')
            return;
        const timer = setTimeout(() => setPhase('streaming'), 700);
        return () => clearTimeout(timer);
    }, [phase]);
    useEffect(() => {
        if (phase !== 'streaming' || revealed >= answer.length)
            return;
        const timer = setTimeout(() => setRevealed((current) => current + chunk), 16);
        return () => clearTimeout(timer);
    }, [answer.length, chunk, phase, revealed]);
    function ask(value) {
        const trimmed = value.trim();
        if (!trimmed)
            return;
        setAsked(trimmed);
        setQuestion('');
        setRevealed(0);
        setPhase('thinking');
    }
    const showPanel = phase !== 'idle';
    return (_jsxs("footer", { className: cn('w-full border-t border-black/[0.08] bg-white text-neutral-900 dark:border-white/[0.09] dark:bg-[#0A0A0B] dark:text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 py-14", children: [_jsxs("div", { className: "text-center", children: [_jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:border-white/[0.1] dark:text-neutral-400", children: [_jsx(IconSparkle, { className: "size-3" }), brand, " docs"] }), _jsx("h2", { className: "mt-4 text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.7px]", children: headline })] }), _jsxs("form", { onSubmit: (event) => {
                            event.preventDefault();
                            ask(question);
                        }, className: "group mx-auto mt-6 flex h-[52px] max-w-[580px] items-center gap-2 rounded-2xl border border-black/[0.1] bg-white pl-4 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,box-shadow] duration-200 focus-within:border-black/[0.28] focus-within:shadow-[0_2px_16px_-4px_rgba(0,0,0,0.12)] dark:border-white/[0.1] dark:bg-white/[0.03] dark:shadow-none dark:focus-within:border-white/[0.3]", children: [_jsx(Input, { ref: inputRef, value: question, placeholder: placeholder, "aria-label": "Ask the documentation", onChange: (event) => setQuestion(event.target.value), className: "min-w-0 flex-1 border-0 bg-transparent px-0 text-[14px] shadow-none ring-offset-0 placeholder:text-neutral-400 focus-visible:ring-0 focus-visible:ring-offset-0 dark:placeholder:text-neutral-600" }), _jsx("button", { type: "submit", "aria-label": "Ask", className: "cursor-pointer grid size-9 shrink-0 place-items-center rounded-xl bg-neutral-900 text-white transition-[transform,opacity] duration-150 ease-out active:scale-[0.96] disabled:opacity-35 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-neutral-100 dark:text-neutral-900", disabled: !question.trim(), children: _jsx(IconArrowUp, { className: "size-4" }) })] }), suggestions.length > 0 && !showPanel && (_jsx("div", { className: "mt-3 flex flex-wrap justify-center gap-1.5", children: suggestions.map((suggestion) => (_jsx("button", { type: "button", onClick: () => ask(suggestion), className: "h-7 cursor-pointer rounded-full border border-black/[0.08] px-3 text-[12px] text-neutral-500 transition-[color,border-color,scale] duration-150 ease-out hover:border-black/[0.18] hover:text-neutral-900 active:scale-[0.96] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-white/[0.1] dark:text-neutral-400 dark:hover:border-white/[0.2] dark:hover:text-neutral-100", children: suggestion }, suggestion))) })), showPanel && (_jsxs("div", { className: "mx-auto mt-5 max-w-[660px] animate-[su-ask-in_260ms_cubic-bezier(0.23,1,0.32,1)] rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-5 motion-reduce:animate-none dark:border-white/[0.09] dark:bg-white/[0.03]", children: [asked && (_jsx("p", { className: "text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400", children: asked })), phase === 'thinking' ? (_jsxs("p", { className: "mt-2 flex items-center gap-1.5 text-[13.5px] text-neutral-500 dark:text-neutral-400", children: ["Searching the docs", _jsx("span", { "aria-hidden": true, className: "flex gap-[3px]", children: [0, 1, 2].map((dot) => (_jsx("span", { className: "size-1 rounded-full bg-current animate-[su-ask-dot_1.1s_ease-in-out_infinite] motion-reduce:animate-none", style: { animationDelay: `${dot * 160}ms` } }, dot))) })] })) : (_jsxs("p", { className: "mt-2 text-pretty text-[14px] leading-[1.65] text-neutral-800 dark:text-neutral-200", children: [answer.slice(0, revealed), !complete && (_jsx("span", { "aria-hidden": true, className: "ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-[su-ask-caret_1s_steps(1,end)_infinite] bg-current motion-reduce:animate-none" }))] })), complete && citations.length > 0 && (_jsx("ul", { className: "mt-4 flex flex-wrap gap-1.5 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]", children: citations.map((citation) => (_jsx("li", { children: _jsxs("a", { href: citation.href, className: "inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-2.5 py-1 text-[11.5px] text-neutral-600 transition-colors duration-150 hover:border-black/[0.18] hover:text-neutral-900 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-neutral-400 dark:hover:text-neutral-100", children: [_jsx("span", { className: "font-mono text-[10px] tabular-nums text-neutral-500 dark:text-neutral-400", children: citation.index }), citation.title] }) }, citation.index))) }))] })), groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "mt-12 grid gap-8 border-t border-black/[0.07] pt-9 dark:border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:text-neutral-50", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: links, socials: socials, className: "mt-10" })] })] }));
}
export default AskDocsFooter;
