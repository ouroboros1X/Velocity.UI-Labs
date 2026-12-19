// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EmptyAction, EmptyPanel, EmptyState, IconChart, IconSwap, SPRING_FLUID, SPRING_SNAPPY, EASE_OUT, } from "./empty-state-kit.js";
const SAMPLE = [0.32, 0.51, 0.44, 0.68, 0.59, 0.82, 0.74];
const LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export function ChartEmpty({ panelTitle = 'Weekly active users', meta = 'Last 7 days · no events', title = 'No data for this range', description = 'Wired up and waiting. Drop in a sample week to see the shape it takes.', sample = SAMPLE, labels = LABELS, loadLabel = 'Load sample data', onLoad, variant = 'Bars', className, }) {
    const [loaded, setLoaded] = React.useState(false);
    const reduced = useReducedMotion();
    const average = sample.reduce((sum, value) => sum + value, 0) / sample.length;
    const points = sample
        .map((value, index) => `${(index / (sample.length - 1)) * 100},${(1 - value) * 100}`)
        .join(' ');
    return (_jsxs(EmptyPanel, { title: panelTitle, meta: loaded ? 'Last 7 days · sample' : meta, toolbar: loaded ? (_jsx(EmptyAction, { emphasis: "quiet", icon: _jsx(IconSwap, {}), onClick: () => setLoaded(false), className: "h-8 px-2.5 text-[13px]", children: "Clear" })) : undefined, className: className, bodyClassName: "px-5 py-7 sm:px-8 sm:py-9", children: [_jsxs("div", { className: "relative mx-auto w-full max-w-[520px]", children: [_jsx("div", { "aria-hidden": true, className: "flex h-[240px] w-full flex-col justify-between", children: [0, 1, 2, 3].map((line) => (_jsx("span", { className: "h-px w-full bg-black/[0.055] dark:bg-white/[0.07]" }, line))) }), _jsxs("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-[240px]", children: [variant === 'Bars' ? (_jsx("div", { className: "flex h-full items-end gap-2", children: sample.map((value, index) => (_jsx(motion.span, { initial: { scaleY: 0 }, animate: { scaleY: loaded ? value : 0 }, transition: reduced
                                        ? { duration: 0 }
                                        : { ...SPRING_FLUID, delay: loaded ? index * 0.045 : 0 }, style: { originY: 1 }, className: "h-full flex-1 rounded-t-[5px] bg-neutral-800 dark:bg-neutral-200" }, index))) })) : (_jsx("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", className: "size-full overflow-visible", "aria-hidden": true, children: _jsx(motion.polyline, { points: points, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke", initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: loaded ? 1 : 0, opacity: loaded ? 1 : 0 }, transition: reduced ? { duration: 0 } : { duration: 0.75, ease: EASE_OUT }, className: "text-neutral-800 dark:text-neutral-100" }) })), _jsx(motion.span, { "aria-hidden": true, initial: false, animate: { opacity: loaded ? 1 : 0, top: `${(1 - average) * 100}%` }, transition: reduced ? { duration: 0 } : { ...SPRING_FLUID, delay: 0.3 }, className: "absolute inset-x-0 border-t border-dashed border-black/25 dark:border-white/30" })] }), _jsx("div", { className: "mt-2 flex gap-2", children: labels.map((label) => (_jsx("span", { className: "flex-1 text-center text-[12px] tracking-[0.01em] text-neutral-600 dark:text-neutral-400", children: label }, label))) }), _jsx(AnimatePresence, { initial: false, children: !loaded && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }, transition: SPRING_SNAPPY, 
                            /* A soft wash rather than a solid one: the gridlines stay faintly
                               visible, which is the only thing an empty chart can still say. */
                            className: "absolute inset-x-0 top-0 flex h-[240px] items-center justify-center rounded-xl bg-white/65 px-4 backdrop-blur-[2px] dark:bg-neutral-950/65", children: _jsx(EmptyState, { icon: _jsx(IconChart, {}), medallionSize: "sm", backdrop: "none", title: title, description: description, className: "max-w-[360px]", actions: _jsx(EmptyAction, { onClick: () => {
                                        setLoaded(true);
                                        onLoad?.();
                                    }, children: loadLabel }) }) })) })] }), _jsx(AnimatePresence, { initial: false, children: loaded && (_jsx(motion.p, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_FLUID, className: "mt-6 text-center text-[13.5px] text-neutral-600 dark:text-neutral-400", children: "Sample data only \u2014 the dashed line is the seven-day average." })) })] }));
}
