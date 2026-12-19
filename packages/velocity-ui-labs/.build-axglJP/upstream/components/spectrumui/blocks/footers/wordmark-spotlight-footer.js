// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useRef, useState } from 'react';
import { cn } from "../../../../lib/utils.js";
import { FooterBar } from "./footer-kit.js";
export function WordmarkSpotlightFooter({ socials, wordmark, tagline, groups = [], legal, copyright, radius = 260, variant = 'Spotlight', className, }) {
    const stage = useRef(null);
    const [pointer, setPointer] = useState(null);
    const onPointerMove = useCallback((event) => {
        const box = stage.current?.getBoundingClientRect();
        if (!box)
            return;
        setPointer({ x: event.clientX - box.left, y: event.clientY - box.top });
    }, []);
    const lit = variant === 'Spotlight' && pointer !== null;
    const fontSize = `clamp(36px, ${(140 / Math.max(1, wordmark.length)).toFixed(2)}cqi, 240px)`;
    return (_jsxs("footer", { className: cn('w-full border-t border-white/[0.07] bg-[#08080A] text-neutral-100', className), children: [_jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 pt-12", children: [groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "text-[13px] font-medium text-neutral-50", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-400 transition-colors duration-150 hover:text-neutral-50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-500", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: wordmark, copyright: copyright, links: legal, socials: socials, tone: "dark", className: "pb-6" })] }), _jsxs("div", { ref: stage, onPointerMove: variant === 'Spotlight' ? onPointerMove : undefined, onPointerLeave: () => setPointer(null), className: "relative select-none overflow-hidden px-6 pb-6", style: { containerType: 'inline-size' }, children: [tagline && (_jsx("p", { className: "mx-auto mb-4 max-w-[1180px] text-pretty text-[13px] leading-[1.6] text-neutral-400", children: tagline })), _jsxs("div", { className: "relative mx-auto max-w-[1180px]", children: [_jsx("p", { "aria-hidden": true, className: "whitespace-nowrap font-semibold leading-[0.82] tracking-[-0.05em] text-white/[0.055]", style: { fontSize }, children: wordmark }), _jsx("p", { "aria-hidden": true, className: cn('pointer-events-none absolute inset-0 whitespace-nowrap font-semibold leading-[0.82] tracking-[-0.05em] text-white transition-opacity duration-300 ease-out motion-reduce:transition-none', lit ? 'opacity-100' : 'opacity-0'), style: {
                                    fontSize,
                                    WebkitMaskImage: pointer
                                        ? `radial-gradient(${radius}px circle at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.45) 45%, transparent 72%)`
                                        : undefined,
                                    maskImage: pointer
                                        ? `radial-gradient(${radius}px circle at ${pointer.x}px ${pointer.y}px, #000 0%, rgba(0,0,0,0.45) 45%, transparent 72%)`
                                        : undefined,
                                }, children: wordmark }), _jsx("span", { className: "sr-only", children: wordmark })] })] })] }));
}
export default WordmarkSpotlightFooter;
