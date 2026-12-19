// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconArrowRight, IconLock, IconStar, IconTickSquare, SPRING_FLUID, } from "./empty-state-kit.js";
const INCLUDES = [
    'Unlimited saved segments',
    'Hourly exports to your warehouse',
    'SAML and SCIM provisioning',
];
/** The feature, drawn and then blurred. Showing the shape of what is behind the wall beats describing it. */
function Preview() {
    return (_jsxs("div", { "aria-hidden": true, className: "grid gap-2.5 p-5", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "h-2.5 w-24 rounded-full bg-neutral-300 dark:bg-white/25" }), _jsx("span", { className: "ml-auto h-6 w-16 rounded-lg bg-neutral-900/85 dark:bg-white/70" })] }), _jsx("div", { className: "grid grid-cols-3 gap-2", children: [0.62, 0.9, 0.44].map((height, index) => (_jsx("span", { className: "flex h-28 flex-col justify-end rounded-xl border border-black/[0.08] p-2 dark:border-white/[0.1]", children: _jsx("span", { style: { height: `${height * 100}%` }, className: "w-full rounded-md bg-neutral-300 dark:bg-white/25" }) }, index))) }), _jsx("div", { className: "flex flex-col gap-1.5", children: [1, 0.8, 0.9, 0.7].map((width, index) => (_jsxs("span", { className: "flex items-center gap-2", children: [_jsx("span", { className: "size-4 rounded-full bg-neutral-200 dark:bg-white/[0.18]" }), _jsx("span", { style: { width: `${width * 70}%` }, className: "h-2 rounded-full bg-neutral-200 dark:bg-white/[0.18]" })] }, index))) })] }));
}
export function LockedEmpty({ panelTitle = 'Cohort analysis', planName = 'Pro', title = 'Cohort analysis is on Pro', description = 'This is what the report looks like with your data in it. Everything else in the workspace stays exactly as it is.', includes = INCLUDES, plansLabel = 'Compare plans', trialLabel = 'Start 14-day trial', onUpgrade, variant = 'Locked', className, }) {
    const [peeking, setPeeking] = React.useState(false);
    const reduced = useReducedMotion();
    return (_jsx(EmptyPanel, { title: panelTitle, meta: `Included in ${planName}`, toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 dark:border-white/[0.09]", children: [_jsx("span", { className: "text-amber-500 [&_svg]:size-3", children: _jsx(IconStar, {}) }), _jsx("span", { className: "font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400", children: planName })] }), className: className, bodyClassName: "p-3 sm:p-5", children: _jsxs("div", { 
            /* A floor under the preview, so the message it sits on top of can never
               be taller than the box it is centred in. */
            className: "relative min-h-[300px] overflow-hidden rounded-2xl border border-black/[0.07] dark:border-white/[0.09]", 
            /* Only the blur changes on hover. Nothing in this box may resize, or
               the panel jumps away from the pointer that is over it. */
            onPointerEnter: (event) => event.pointerType === 'mouse' && setPeeking(true), onPointerLeave: () => setPeeking(false), children: [_jsx(motion.div, { animate: {
                        filter: reduced ? 'blur(5px)' : peeking ? 'blur(2.5px)' : 'blur(5px)',
                        opacity: peeking ? 0.75 : 0.55,
                        scale: reduced ? 1 : peeking ? 1.015 : 1,
                    }, transition: reduced ? { duration: 0 } : SPRING_FLUID, className: "pointer-events-none select-none", children: _jsx(Preview, {}) }), _jsx("div", { className: cn('absolute inset-0 flex items-center justify-center px-5', 'bg-gradient-to-b from-white/70 via-white/90 to-white/95', 'dark:from-neutral-950/70 dark:via-neutral-950/90 dark:to-neutral-950/95'), children: _jsx(EmptyState, { icon: _jsx(IconLock, {}), medallionSize: "sm", backdrop: "none", eyebrow: variant === 'Trial' ? '14 days free' : undefined, title: title, description: description, actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { onClick: onUpgrade, trailing: _jsx(IconArrowRight, {}), children: variant === 'Trial' ? trialLabel : plansLabel }), _jsx(EmptyAction, { emphasis: "quiet", children: "Ask an admin to enable it" })] }), children: _jsx("ul", { className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5", children: includes.map((line) => (_jsxs("li", { className: "flex items-center gap-1.5 text-[13px] text-neutral-600 dark:text-neutral-400", children: [_jsx("span", { className: "text-neutral-400 [&_svg]:size-3.5 dark:text-neutral-500", children: _jsx(IconTickSquare, {}) }), line] }, line))) }) }) })] }) }));
}
