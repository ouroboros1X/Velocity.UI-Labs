// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — TaskCheckbox
 *
 * A deeply satisfying todo checkbox row. Checking fills the box with a snappy
 * spring, draws the check in, pops the box and fires a tiny confetti burst
 * while a strikethrough sweeps across the label; unchecking reverses quickly
 * with no fanfare. Works controlled or uncontrolled, honors
 * prefers-reduced-motion, and exposes real checkbox semantics via
 * role="checkbox" and aria-checked.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <TaskCheckbox
 *   label="Ship the changelog"
 *   description="Blocks the Friday release"
 *   onCheckedChange={(checked) => save(checked)}
 * />
 */
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "./utils.js";
// ─── Constants ───────────────────────────────────────────────────────────────
/** Snappy spring for micro moves (box fill scaling in) */
const MICRO_SPRING = { type: "spring", stiffness: 500, damping: 30 };
/** Ease for line reveals (label strikethrough) */
const REVEAL_EASE = [0.22, 1, 0.36, 1];
/** Check stroke starts drawing shortly after the fill lands */
const CHECK_DRAW_DELAY = 0.06;
const CHECK_DRAW_DURATION = 0.2;
/** Strikethrough grows on check, shrinks faster on uncheck */
const STRIKE_DURATION = 0.25;
const UNSTRIKE_DURATION = 0.15;
const STRIKE_HEIGHT = 1.5;
/** Box pop on check only — overshoot is reserved for the positive moment */
const POP_KEYFRAMES = [1, 0.9, 1.05, 1];
const POP_DURATION = 0.4;
const POP_TIMES = [0, 0.3, 0.7, 1];
/** Confetti burst fired from the box on check */
const CONFETTI_COUNT = 6;
const CONFETTI_DURATION = 0.5;
/** Radial travel, as multiples of the box size (alternating far/near) */
const CONFETTI_DISTANCE_FAR = 1.6;
const CONFETTI_DISTANCE_NEAR = 1.25;
/** neutral-400 and emerald-500 — emerald is the celebration accent */
const CONFETTI_COLORS = ["#a3a3a3", "#10b981"];
const CHECK_PATH = "M5 12.5L10 17.5L19 7.5";
const SIZES = {
    sm: {
        gap: "gap-2.5",
        // 24px hit target; negative margins keep the layout footprint at box size
        hit: "-m-1 -mt-0.5 h-6 w-6",
        box: "h-4 w-4",
        radius: "rounded",
        boxPx: 16,
        label: "text-sm leading-5",
        description: "text-xs leading-4",
    },
    md: {
        gap: "gap-3",
        hit: "-m-1 h-7 w-7",
        box: "h-5 w-5",
        radius: "rounded-md",
        boxPx: 20,
        label: "text-sm leading-5",
        description: "text-xs leading-4",
    },
    lg: {
        gap: "gap-3",
        hit: "-m-1 h-8 w-8",
        box: "h-6 w-6",
        radius: "rounded-md",
        boxPx: 24,
        label: "text-base leading-6",
        description: "text-sm leading-5",
    },
};
// ─── Component ───────────────────────────────────────────────────────────────
export function TaskCheckbox({ checked: checkedProp, defaultChecked = false, onCheckedChange, label, description, size = "md", disabled = false, className, }) {
    const shouldReduceMotion = useReducedMotion();
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const [burstKey, setBurstKey] = useState(0);
    const labelId = useId();
    const descriptionId = useId();
    const checked = checkedProp ?? internalChecked;
    const sizes = SIZES[size];
    const confettiDotSize = Math.max(3, Math.round(sizes.boxPx * 0.2));
    const toggle = useCallback(() => {
        if (disabled)
            return;
        const next = !checked;
        if (checkedProp === undefined)
            setInternalChecked(next);
        onCheckedChange?.(next);
        if (next && !shouldReduceMotion)
            setBurstKey((key) => key + 1);
    }, [checked, checkedProp, disabled, onCheckedChange, shouldReduceMotion]);
    return (_jsxs("div", { className: cn("group flex select-none touch-manipulation items-start", sizes.gap, disabled && "pointer-events-none opacity-50", className), children: [_jsx(motion.button, { type: "button", role: "checkbox", "aria-checked": checked, "aria-labelledby": labelId, "aria-describedby": description ? descriptionId : undefined, disabled: disabled, onClick: toggle, whileTap: shouldReduceMotion ? undefined : { scale: 0.9 }, transition: MICRO_SPRING, className: cn("relative flex shrink-0 items-center justify-center rounded-md", "focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-neutral-950 dark:focus-visible:ring-neutral-300", sizes.hit), children: _jsxs(motion.span, { className: cn("relative flex items-center justify-center border bg-white transition-colors duration-200 dark:bg-neutral-900", checked
                        ? "border-neutral-900 dark:border-white"
                        : "border-neutral-200 group-hover:border-neutral-400 dark:border-neutral-800 dark:group-hover:border-neutral-600", sizes.box, sizes.radius), initial: false, animate: checked && !shouldReduceMotion
                        ? { scale: POP_KEYFRAMES }
                        : { scale: 1 }, transition: checked && !shouldReduceMotion
                        ? { duration: POP_DURATION, times: POP_TIMES, ease: "easeOut" }
                        : { duration: 0.15 }, children: [_jsx(motion.span, { "aria-hidden": "true", className: cn("absolute inset-0 bg-neutral-900 dark:bg-white", sizes.radius), initial: false, animate: { scale: checked ? 1 : 0 }, transition: shouldReduceMotion
                                ? { duration: 0 }
                                : checked
                                    ? MICRO_SPRING
                                    : { duration: 0.15, ease: "easeOut" } }), _jsx("svg", { viewBox: "0 0 24 24", className: "relative h-full w-full p-[15%] text-white dark:text-neutral-900", fill: "none", stroke: "currentColor", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: _jsx(motion.path, { d: CHECK_PATH, initial: false, animate: {
                                    pathLength: checked ? 1 : 0,
                                    opacity: checked ? 1 : 0,
                                }, transition: shouldReduceMotion
                                    ? { duration: 0 }
                                    : checked
                                        ? {
                                            pathLength: {
                                                delay: CHECK_DRAW_DELAY,
                                                duration: CHECK_DRAW_DURATION,
                                                ease: "easeOut",
                                            },
                                            opacity: { delay: CHECK_DRAW_DELAY, duration: 0.01 },
                                        }
                                        : { duration: 0.1 } }) }), burstKey > 0 && !shouldReduceMotion && (_jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: Array.from({ length: CONFETTI_COUNT }).map((_, index) => {
                                const angle = (index / CONFETTI_COUNT) * Math.PI * 2 - Math.PI / 2;
                                const distance = sizes.boxPx *
                                    (index % 2 === 0
                                        ? CONFETTI_DISTANCE_FAR
                                        : CONFETTI_DISTANCE_NEAR);
                                return (_jsx(motion.span, { className: "absolute rounded-full", style: {
                                        width: confettiDotSize,
                                        height: confettiDotSize,
                                        backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
                                    }, initial: { x: 0, y: 0, scale: 0, opacity: 1 }, animate: {
                                        x: Math.cos(angle) * distance,
                                        y: Math.sin(angle) * distance,
                                        scale: [0, 1, 0.3],
                                        opacity: [1, 1, 0],
                                    }, transition: {
                                        duration: CONFETTI_DURATION,
                                        ease: "easeOut",
                                    }, onAnimationComplete: index === CONFETTI_COUNT - 1
                                        ? () => setBurstKey(0)
                                        : undefined }, `confetti-${burstKey}-${index}`));
                            }) }))] }) }), _jsxs("div", { onClick: toggle, className: cn("flex min-w-0 flex-col", !disabled && "cursor-pointer"), children: [_jsxs("span", { id: labelId, className: cn("relative w-fit transition-colors", checked
                            ? "text-neutral-400 duration-200 dark:text-neutral-600"
                            : "text-neutral-900 duration-150 dark:text-neutral-100", sizes.label), children: [label, _jsx(motion.span, { "aria-hidden": "true", className: "absolute left-0 right-0 bg-neutral-400 dark:bg-neutral-600", style: {
                                    height: STRIKE_HEIGHT,
                                    top: `calc(50% - ${STRIKE_HEIGHT / 2}px)`,
                                    transformOrigin: checked ? "0% 50%" : "100% 50%",
                                }, initial: false, animate: { scaleX: checked ? 1 : 0 }, transition: shouldReduceMotion
                                    ? { duration: 0 }
                                    : {
                                        duration: checked ? STRIKE_DURATION : UNSTRIKE_DURATION,
                                        ease: REVEAL_EASE,
                                    } })] }), description && (_jsx("span", { id: descriptionId, className: cn("mt-0.5 transition-colors duration-200", checked
                            ? "text-neutral-400 dark:text-neutral-700"
                            : "text-neutral-500 dark:text-neutral-400", sizes.description), children: description }))] })] }));
}
