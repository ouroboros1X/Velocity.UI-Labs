// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — PasswordStrengthInput
 *
 * A password input with an animated strength meter and requirements
 * checklist. Typing fills a four-segment meter sequentially with a spring,
 * the strength label crossfades between "Too weak" and "Strong", and each
 * satisfied rule draws a check into an emerald circle. Includes an eye
 * visibility toggle, works controlled or uncontrolled, honors
 * prefers-reduced-motion, and announces strength changes politely to
 * screen readers.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <PasswordStrengthInput onValueChange={(value) => setPassword(value)} />
 */
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "./utils.js";
// ─── Constants ───────────────────────────────────────────────────────────────
export const DEFAULT_RULES = [
    { label: "At least 8 characters", test: (value) => value.length >= 8 },
    { label: "One uppercase letter", test: (value) => /[A-Z]/.test(value) },
    { label: "One number", test: (value) => /[0-9]/.test(value) },
    { label: "One symbol", test: (value) => /[^A-Za-z0-9]/.test(value) },
];
const SEGMENT_COUNT = 4;
/** Delay between segments when several fill or empty in a single change */
const SEGMENT_STAGGER = 0.06;
/** Check mark draw time once a rule flips to satisfied */
const CHECK_DRAW_DURATION = 0.2;
/** In-place crossfade when already-filled segments change color */
const COLOR_CROSSFADE_DURATION = 0.25;
const SEGMENT_SPRING = { type: "spring", stiffness: 500, damping: 32 };
const LABEL_SPRING = { type: "spring", stiffness: 400, damping: 30 };
const TOGGLE_SPRING = { type: "spring", stiffness: 500, damping: 30 };
// Indexed by score; score 0 shows no fill so its color never renders
const SCORE_COLORS = [
    "#f43f5e", // unused (score 0)
    "#f43f5e", // rose-500
    "#f97316", // orange-500
    "#fbbf24", // amber-400
    "#10b981", // emerald-500
];
const STRENGTH_LABELS = ["Too weak", "Too weak", "Fair", "Good", "Strong"];
const LABEL_CLASSES = [
    "text-neutral-400 dark:text-neutral-500",
    "text-rose-500",
    "text-orange-500",
    "text-amber-500 dark:text-amber-400",
    "text-emerald-500",
];
const labelVariants = {
    enter: (direction) => ({ y: direction * 8, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (direction) => ({ y: direction * -8, opacity: 0 }),
};
// ─── Component ───────────────────────────────────────────────────────────────
export function PasswordStrengthInput({ value: valueProp, defaultValue = "", onValueChange, rules = DEFAULT_RULES, showChecklist = true, showMeter = true, placeholder = "Enter password", id, name, autoComplete = "new-password", disabled = false, onFocus, onBlur, className, }) {
    const shouldReduceMotion = useReducedMotion();
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [visible, setVisible] = useState(false);
    const value = valueProp ?? internalValue;
    const autoId = useId();
    const inputId = id ?? `${autoId}-password`;
    const meterId = `${inputId}-strength`;
    const satisfied = rules.map((rule) => rule.test(value));
    const satisfiedCount = satisfied.filter(Boolean).length;
    const score = rules.length === 0
        ? 0
        : Math.ceil((satisfiedCount / rules.length) * SEGMENT_COUNT);
    const strengthLabel = STRENGTH_LABELS[score];
    const fillColor = SCORE_COLORS[score];
    // The previous committed score decides which segments actually changed,
    // and the direction drives the label slide and the segment stagger order
    const prevScoreRef = useRef(score);
    const prevScore = prevScoreRef.current;
    const direction = score >= prevScore ? 1 : -1;
    useEffect(() => {
        prevScoreRef.current = score;
    }, [score]);
    const handleChange = useCallback((event) => {
        const next = event.target.value;
        if (valueProp === undefined)
            setInternalValue(next);
        onValueChange?.(next);
    }, [valueProp, onValueChange]);
    return (_jsxs("div", { className: cn("flex w-full flex-col gap-3", className), children: [_jsxs("div", { className: "relative", children: [_jsx("input", { type: visible ? "text" : "password", id: inputId, name: name, value: value, onChange: handleChange, onFocus: onFocus, onBlur: onBlur, placeholder: placeholder, autoComplete: autoComplete, disabled: disabled, "aria-describedby": showMeter ? meterId : undefined, className: cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "pr-10") }), _jsx("button", { type: "button", onClick: () => setVisible((current) => !current), disabled: disabled, "aria-label": visible ? "Hide password" : "Show password", "aria-pressed": visible, className: cn("absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 touch-manipulation select-none items-center justify-center rounded-md text-neutral-500 transition-colors", "hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200/70 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:active:bg-neutral-700/60", "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "disabled:pointer-events-none disabled:opacity-50"), children: _jsx(AnimatePresence, { initial: false, mode: "popLayout", children: _jsx(motion.span, { className: "inline-flex", initial: { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.6 }, transition: shouldReduceMotion ? { duration: 0 } : TOGGLE_SPRING, children: visible ? (_jsx(EyeOff, { size: 16, "aria-hidden": "true" })) : (_jsx(Eye, { size: 16, "aria-hidden": "true" })) }, visible ? "hide" : "show") }) })] }), showMeter && (_jsxs("div", { id: meterId, role: "status", "aria-live": "polite", children: [_jsxs("span", { className: "sr-only", children: ["Password strength: ", strengthLabel] }), _jsxs("div", { className: "flex items-center gap-3", "aria-hidden": "true", children: [_jsx("div", { className: "flex flex-1 gap-1.5", children: Array.from({ length: SEGMENT_COUNT }).map((_, index) => {
                                    const filled = index < score;
                                    const wasFilled = index < prevScore;
                                    // Only segments whose fill state changed animate, staggered
                                    // outward from the previous score — 3→4 moves just the new
                                    // segment with zero delay (no replay of settled segments),
                                    // and a decrease empties only the removed ones right-to-left
                                    const order = filled === wasFilled
                                        ? 0
                                        : direction > 0
                                            ? index - Math.min(prevScore, score)
                                            : Math.max(prevScore, score) - 1 - index;
                                    return (_jsx("div", { className: "h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800", children: _jsx(motion.div, { className: "h-full w-full origin-left rounded-full", initial: false, animate: {
                                                scaleX: filled ? 1 : 0,
                                                backgroundColor: fillColor,
                                            }, transition: shouldReduceMotion
                                                ? { duration: 0 }
                                                : {
                                                    scaleX: {
                                                        ...SEGMENT_SPRING,
                                                        delay: order * SEGMENT_STAGGER,
                                                    },
                                                    // Color always crossfades in place, undelayed,
                                                    // so settled segments re-tint without moving
                                                    backgroundColor: {
                                                        duration: COLOR_CROSSFADE_DURATION,
                                                    },
                                                } }) }, index));
                                }) }), _jsxs("span", { className: "relative inline-grid h-4 shrink-0 items-center justify-items-end overflow-hidden", children: [Array.from(new Set(STRENGTH_LABELS)).map((spacer) => (_jsx("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 text-xs font-medium", children: spacer }, spacer))), _jsx(AnimatePresence, { mode: "popLayout", initial: false, custom: direction, children: _jsx(motion.span, { className: cn("col-start-1 row-start-1 text-xs font-medium transition-colors", LABEL_CLASSES[score]), custom: direction, variants: labelVariants, initial: "enter", animate: "center", exit: "exit", transition: shouldReduceMotion ? { duration: 0 } : LABEL_SPRING, children: strengthLabel }, strengthLabel) })] })] })] })), showChecklist && rules.length > 0 && (_jsx("ul", { "aria-label": "Password requirements", className: "flex flex-col gap-1.5", children: rules.map((rule, index) => {
                    const done = satisfied[index];
                    return (_jsxs("li", { className: cn("flex items-center gap-2 text-[13px] transition-colors duration-200", done
                            ? "text-neutral-900 dark:text-neutral-100"
                            : "text-neutral-500 dark:text-neutral-400"), children: [_jsxs("svg", { viewBox: "0 0 16 16", className: "h-3.5 w-3.5 shrink-0", "aria-hidden": "true", children: [_jsx("circle", { cx: "8", cy: "8", r: "6.5", strokeWidth: "1.5", className: cn("transition-colors duration-200", done
                                            ? "fill-emerald-500 stroke-emerald-500"
                                            : "fill-transparent stroke-neutral-300 dark:stroke-neutral-700") }), _jsx(motion.path, { d: "M4.5 8.5 7 11l4.5-5", fill: "none", stroke: "#fff", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", initial: false, animate: { pathLength: done ? 1 : 0, opacity: done ? 1 : 0 }, transition: shouldReduceMotion
                                            ? { duration: 0 }
                                            : {
                                                pathLength: {
                                                    duration: CHECK_DRAW_DURATION,
                                                    ease: "easeOut",
                                                },
                                                opacity: { duration: 0.15 },
                                            } })] }), _jsxs("span", { children: [rule.label, done && _jsx("span", { className: "sr-only", children: " satisfied" })] })] }, rule.label));
                }) }))] }));
}
