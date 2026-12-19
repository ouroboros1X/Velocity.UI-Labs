// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowRight, Building2, FileText, TrendingUp } from 'lucide-react';
import { cn } from "./utils.js";
import { REVEAL_KEYFRAMES, revealClass, revealDelay, useReveal } from "./pricing-reveal.js";
const PALETTE = [
    {
        icon: FileText,
        wash: 'from-[#e8efff] dark:from-[#1a2338]',
        iconColor: 'text-[#4a7dfc] dark:text-[#8fadff]',
        label: 'text-[#8a8580] dark:text-[#98938d]',
    },
    {
        icon: TrendingUp,
        wash: 'from-[#f3f7d4] dark:from-[#272b10]',
        iconColor: 'text-[#7f931c] dark:text-[#bdd14b]',
        label: 'text-[#7f931c] dark:text-[#bdd14b]',
    },
    {
        icon: Building2,
        wash: 'from-[#f5ecfe] dark:from-[#2a1c3c]',
        iconColor: 'text-[#a34df0] dark:text-[#c894f7]',
        label: 'text-[#4a7dfc] dark:text-[#8fadff]',
    },
];
export function GradientTiers({ plans, eyebrow, heading, subheading, notes = [], variant = 'Tinted', className, }) {
    const { ref, shown } = useReveal();
    return (_jsxs("section", { ref: ref, className: cn('@container w-full', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: REVEAL_KEYFRAMES } }), heading && (_jsxs("div", { className: cn('mx-auto mb-10 max-w-[54ch] text-center', revealClass(shown)), children: [eyebrow && (_jsxs("span", { className: "inline-flex items-center gap-2.5", children: [_jsxs("span", { "aria-hidden": true, className: "flex gap-1", children: [_jsx("span", { className: "size-1.5 rounded-full bg-[#4a7dfc]" }), _jsx("span", { className: "size-1.5 rounded-full bg-[#7f931c]" }), _jsx("span", { className: "size-1.5 rounded-full bg-[#a34df0]" })] }), _jsx("span", { className: "text-[12px] font-semibold uppercase tracking-[0.12em] text-[#78716c] dark:text-[#98938d]", children: eyebrow })] })), _jsx("h2", { className: "mt-4 text-balance [font-family:var(--font-spectral,Georgia,serif)] text-[28px] font-normal leading-[1.08] tracking-[-0.5px] text-[#1c1b1a] dark:text-[#f5f5f4] @sm:text-[34px] @lg:text-[42px]", children: heading }), subheading && (_jsx("p", { className: "mt-3 text-pretty text-[16px] leading-[1.55] text-[#57534e] dark:text-[#a8a29e]", children: subheading }))] })), _jsx("div", { className: "grid w-full grid-cols-1 overflow-hidden border border-[#e2e0dd] bg-white @3xl:grid-cols-3 dark:border-[#2b2b30] dark:bg-[#0f0f11]", children: plans.map((plan, position) => {
                    const palette = PALETTE[position % PALETTE.length];
                    const Icon = palette.icon;
                    const note = notes[position] ?? {};
                    return (_jsxs("div", { style: revealDelay(shown, position), className: cn('relative flex flex-col border-t border-[#e2e0dd] px-8 pb-10 pt-9 first:border-t-0 @3xl:border-l @3xl:border-t-0 @3xl:first:border-l-0 dark:border-[#2b2b30]', revealClass(shown)), children: [variant === 'Tinted' && (_jsx("span", { "aria-hidden": true, className: cn('absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b to-transparent', palette.wash) })), _jsxs("div", { className: "relative", children: [_jsxs("div", { className: "flex items-start justify-between", children: [_jsx(Icon, { "aria-hidden": true, className: cn('size-6', palette.iconColor), strokeWidth: 1.8 }), plan.badge && (_jsx("span", { className: "rounded-full bg-[#e7edc4] px-3.5 py-1.5 text-[14px] font-medium text-[#5b661c] dark:bg-[#2e3413] dark:text-[#cade5e]", children: plan.badge }))] }), _jsx("h3", { className: "mt-6 [font-family:var(--font-spectral,Georgia,serif)] text-[30px] font-normal leading-none tracking-[-0.5px] text-[#1c1b1a] dark:text-[#f5f5f4] @sm:text-[34px] @lg:text-[38px]", children: plan.name }), _jsx("p", { className: "mt-3 text-pretty text-[16.5px] leading-[1.5] text-[#57534e] dark:text-[#a8a29e]", children: plan.tagline }), _jsxs("div", { className: "mt-7 flex min-h-[42px] items-baseline justify-between gap-4", children: [_jsx("span", { className: "whitespace-nowrap text-[27px] font-semibold tracking-[-0.5px] text-[#1c1b1a] dark:text-[#f5f5f4]", children: note.price ?? 'Custom pricing' }), note.priceNote && (_jsx("span", { className: "text-right text-[15px] leading-snug text-[#78716c] dark:text-[#8f8a85]", children: note.priceNote }))] }), _jsxs("button", { type: "button", className: cn('group mt-6 flex h-[52px] w-full items-center justify-center gap-2 rounded-[3px] text-[16px] font-medium', 'transition-[transform,background-color,border-color] duration-150 active:scale-[0.98]', 'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4a7dfc] focus-visible:ring-offset-2', position === 0
                                            ? 'border border-black/40 bg-[#3a3733] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] hover:bg-[#292624] dark:border-white/20 dark:bg-[#f5f5f4] dark:text-[#1c1917] dark:shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] dark:hover:bg-white'
                                            : 'border border-[#d9d6d2] bg-white text-[#453f54] hover:border-[#b9b5af] dark:border-white/[0.15] dark:bg-transparent dark:text-[#d3cde2] dark:hover:border-white/[0.3]'), children: [plan.cta, position > 0 && (_jsx(ArrowRight, { "aria-hidden": true, className: "size-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" }))] }), _jsx("p", { className: cn('mt-9 text-[13px] font-semibold uppercase tracking-[0.05em]', palette.label), children: plan.inherits ? `Everything in ${plan.inherits}, plus:` : 'Core functionality' }), _jsx("ul", { className: "mt-6 space-y-[18px]", children: plan.features.map((feature) => (_jsxs("li", { className: "flex items-baseline gap-3.5", children: [_jsx("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": true, className: "size-4 shrink-0 translate-y-0.5 text-[#1c1b1a] dark:text-[#f5f5f4]", children: _jsx("path", { d: "m2.5 9 3.5 3.5L13.5 4", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }), _jsx("span", { className: "text-[16.5px] leading-[1.45] text-[#292524] dark:text-[#d6d3d1]", children: feature })] }, feature))) }), note.footnote && (_jsx("p", { className: "mt-10 text-center text-[15.5px] text-[#57534e] dark:text-[#a8a29e]", children: note.footnote }))] })] }, plan.id));
                }) })] }));
}
export default GradientTiers;
