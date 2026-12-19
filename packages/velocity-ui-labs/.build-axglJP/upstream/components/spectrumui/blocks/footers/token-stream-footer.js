// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { cn } from "../../../../lib/utils.js";
import { FooterBar } from "./footer-kit.js";
const KEYFRAMES = `
@keyframes su-token-in { from { opacity: 0; transform: translateY(6px); filter: blur(4px) } to { opacity: 1; transform: none; filter: blur(0) } }
@keyframes su-token-caret { 0%, 49% { opacity: 1 } 50%, 100% { opacity: 0 } }
`;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
function subscribeToMotionPreference(onChange) {
    const query = window.matchMedia(REDUCED_MOTION);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}
function usePrefersReducedMotion() {
    return useSyncExternalStore(subscribeToMotionPreference, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}
export function TokenStreamFooter({ links, socials, brand, manifesto, groups = [], meta = [], copyright, tokenDelay = 55, variant = 'Stream', className, }) {
    const tokens = useMemo(() => manifesto.split(/(\s+)/), [manifesto]);
    const reduced = usePrefersReducedMotion();
    const immediate = variant === 'Instant' || reduced;
    const [started, setStarted] = useState(false);
    const [count, setCount] = useState(0);
    const [renderedFor, setRenderedFor] = useState(manifesto);
    const root = useRef(null);
    if (renderedFor !== manifesto) {
        setRenderedFor(manifesto);
        setStarted(false);
        setCount(0);
    }
    useEffect(() => {
        if (immediate || started)
            return;
        const node = root.current;
        if (!node)
            return;
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                setStarted(true);
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -15% 0px' });
        observer.observe(node);
        return () => observer.disconnect();
    }, [immediate, started]);
    useEffect(() => {
        if (immediate || !started || count >= tokens.length)
            return;
        const timer = setTimeout(() => setCount((current) => current + 1), tokenDelay);
        return () => clearTimeout(timer);
    }, [count, immediate, started, tokenDelay, tokens.length]);
    const shown = immediate ? tokens.length : count;
    const streaming = !immediate && started && count < tokens.length;
    return (_jsxs("footer", { ref: root, className: cn('w-full border-t border-black/[0.08] bg-white text-neutral-900 dark:border-white/[0.09] dark:bg-[#0A0A0B] dark:text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 py-12", children: [_jsx("span", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: brand }), _jsx("span", { className: "sr-only", children: manifesto }), _jsx("p", { "aria-hidden": true, className: "mt-4 max-w-[34ch] text-balance text-[clamp(23px,3.1vw,34px)] font-semibold leading-[1.18] tracking-[-0.9px]", children: tokens.map((token, index) => {
                            const landed = index < shown;
                            return (_jsxs(Fragment, { children: [token.trim() === '' ? (_jsx("span", { "aria-hidden": true, children: token })) : (_jsx("span", { "aria-hidden": true, className: cn('inline-block', landed
                                            ? 'animate-[su-token-in_320ms_cubic-bezier(0.23,1,0.32,1)_backwards] motion-reduce:animate-none'
                                            : 'invisible'), children: token })), streaming && index === shown - 1 && (_jsx("span", { "aria-hidden": true, className: "ml-1 inline-block h-[0.72em] w-[3px] translate-y-[-0.02em] animate-[su-token-caret_1s_steps(1,end)_infinite] bg-current align-middle motion-reduce:animate-none" }))] }, index));
                        }) }), meta.length > 0 && (_jsx("dl", { className: "mt-9 grid grid-cols-2 gap-6 border-y border-black/[0.07] py-7 dark:border-white/[0.08] lg:grid-cols-4", children: meta.map((entry) => (_jsxs("div", { children: [_jsx("dt", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: entry.label }), _jsx("dd", { className: "mt-2 font-mono text-[18px] leading-none tabular-nums tracking-[-0.4px] text-neutral-900 sm:text-[22px] sm:tracking-[-0.6px] dark:text-neutral-100", children: entry.value })] }, entry.label))) })), groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "text-[13px] font-medium text-neutral-900 dark:text-neutral-50", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:text-neutral-50", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: links, socials: socials, className: "mt-10" })] })] }));
}
export default TokenStreamFooter;
