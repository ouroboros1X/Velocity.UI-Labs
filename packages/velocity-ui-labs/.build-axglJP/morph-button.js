// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — MorphButton
 *
 * A multi-state async action button. Clicking runs your action while the pill
 * morphs its width to fit each state's content: a rotating arc spinner while
 * loading, an emerald check that draws in on success, or a rose X with a tight
 * shake on error — then it melts back to idle. Works controlled or
 * uncontrolled, honors prefers-reduced-motion, and announces every state to
 * screen readers via a polite live region.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <MorphButton onAction={() => saveChanges()}>Save changes</MorphButton>
 */
"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "./utils.js";
// ─── Constants ───────────────────────────────────────────────────────────────
/** Snappy spring for micro moves: width morph, tap scale */
const SPRING_SNAPPY = { type: "spring", stiffness: 500, damping: 30 };
/** Softer spring for the success icon's subtle overshoot pop */
const SPRING_SOFT = { type: "spring", stiffness: 260, damping: 22 };
/** Reveal ease for content slides and icon draw-ins */
const EASE_REVEAL = [0.22, 1, 0.36, 1];
/** Vertical travel (px) of content crossfading between states */
const CONTENT_SHIFT = 8;
/** Duration (s) of the content slide between states */
const CONTENT_DURATION = 0.3;
/** Duration (s) of the check/X stroke draw-in */
const DRAW_DURATION = 0.25;
/** Tight error shake: ≤ 4px, no bounce */
const SHAKE_KEYFRAMES = [0, -3, 3, -2, 2, 0];
/** Duration (s) of the error shake */
const SHAKE_DURATION = 0.25;
/** Seconds per spinner revolution */
const SPIN_DURATION = 0.8;
/** Fraction of the spinner circle shown as the arc */
const SPINNER_ARC = 0.75;
/** Spinner circle radius within its 24px viewBox */
const SPINNER_RADIUS = 10;
/** Default hold (ms) on success/error before auto-reset */
const DEFAULT_RESET_DELAY = 1800;
const SIZES = {
    sm: { button: "h-8 px-3 text-xs", content: "gap-1.5", icon: 14 },
    md: { button: "h-10 px-4 text-sm", content: "gap-2", icon: 16 },
    lg: { button: "h-12 px-5 text-base", content: "gap-2", icon: 18 },
};
const CHECK_PATH = "M5 13l4.5 4.5L19 7";
const X_PATHS = ["M7 7l10 10", "M17 7L7 17"];
const STATE_CLASSES = {
    idle: "bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",
    loading: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
    success: "bg-emerald-500 text-white",
    error: "bg-rose-500 text-white",
};
// ─── Icons ───────────────────────────────────────────────────────────────────
function SpinnerIcon({ size }) {
    const circumference = 2 * Math.PI * SPINNER_RADIUS;
    return (_jsx(motion.svg, { viewBox: "0 0 24 24", width: size, height: size, fill: "none", "aria-hidden": "true", animate: { rotate: 360 }, transition: { duration: SPIN_DURATION, ease: "linear", repeat: Infinity }, children: _jsx("circle", { cx: "12", cy: "12", r: SPINNER_RADIUS, stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeDasharray: `${circumference * SPINNER_ARC} ${circumference}` }) }));
}
function DrawnIcon({ paths, size, instant, }) {
    return (_jsx("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: paths.map((d, index) => (_jsx(motion.path, { d: d, initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: instant
                ? { duration: 0 }
                : {
                    duration: DRAW_DURATION,
                    ease: EASE_REVEAL,
                    delay: index * 0.05,
                } }, d))) }));
}
// ─── Component ───────────────────────────────────────────────────────────────
export function MorphButton({ children, onAction, state: stateProp, onClick, loadingLabel, successLabel = "Done", errorLabel = "Failed", resetDelay = DEFAULT_RESET_DELAY, size = "md", disabled = false, className, }) {
    const shouldReduceMotion = useReducedMotion();
    const [internalState, setInternalState] = useState("idle");
    const mountedRef = useRef(true);
    const isControlled = stateProp !== undefined;
    const state = stateProp ?? internalState;
    const interactive = state === "idle" && !disabled;
    const { button: sizeClasses, content: contentGap, icon: iconSize } = SIZES[size];
    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
        };
    }, []);
    // Auto-reset the internal machine; cleanup clears the timer on unmount or
    // when the state moves on before the delay elapses
    useEffect(() => {
        if (isControlled)
            return;
        if (internalState !== "success" && internalState !== "error")
            return;
        const timer = setTimeout(() => setInternalState("idle"), resetDelay);
        return () => clearTimeout(timer);
    }, [internalState, isControlled, resetDelay]);
    const handleClick = useCallback(async (event) => {
        if (!interactive)
            return;
        onClick?.(event);
        if (isControlled || !onAction)
            return;
        setInternalState("loading");
        try {
            await onAction();
            if (mountedRef.current)
                setInternalState("success");
        }
        catch {
            if (mountedRef.current)
                setInternalState("error");
        }
    }, [interactive, isControlled, onAction, onClick]);
    const announcement = state === "loading"
        ? loadingLabel ?? "Loading"
        : state === "success"
            ? successLabel
            : state === "error"
                ? errorLabel
                : "";
    let content;
    if (state === "loading") {
        content = (_jsxs(_Fragment, { children: [_jsx(SpinnerIcon, { size: iconSize }), loadingLabel && _jsx("span", { children: loadingLabel })] }));
    }
    else if (state === "success") {
        content = (_jsxs(_Fragment, { children: [_jsx(motion.span, { className: "inline-flex", initial: shouldReduceMotion ? false : { scale: 0.6 }, animate: { scale: 1 }, transition: SPRING_SOFT, children: _jsx(DrawnIcon, { paths: [CHECK_PATH], size: iconSize, instant: !!shouldReduceMotion }) }), successLabel && _jsx("span", { children: successLabel })] }));
    }
    else if (state === "error") {
        content = (_jsxs(_Fragment, { children: [_jsx(DrawnIcon, { paths: X_PATHS, size: iconSize, instant: !!shouldReduceMotion }), errorLabel && _jsx("span", { children: errorLabel })] }));
    }
    else {
        content = children;
    }
    return (_jsxs(motion.button, { type: "button", layout: true, onClick: handleClick, disabled: disabled, "aria-disabled": !interactive || undefined, "aria-busy": state === "loading" || undefined, "aria-label": typeof children === "string" ? children : undefined, style: { borderRadius: 999 }, whileTap: interactive && !shouldReduceMotion ? { scale: 0.97 } : undefined, animate: state === "error" && !shouldReduceMotion
            ? { x: SHAKE_KEYFRAMES }
            : { x: 0 }, transition: {
            layout: shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY,
            scale: SPRING_SNAPPY,
            x: { duration: SHAKE_DURATION, ease: "easeInOut" },
        }, className: cn("relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-medium", "transition-colors duration-300", "focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:focus-visible:ring-neutral-300", "disabled:pointer-events-none disabled:opacity-50", !interactive && "pointer-events-none", STATE_CLASSES[state], sizeClasses, className), children: [_jsx(AnimatePresence, { mode: "popLayout", initial: false, children: _jsx(motion.span, { className: cn("inline-flex items-center justify-center whitespace-nowrap", contentGap), initial: { y: CONTENT_SHIFT, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -CONTENT_SHIFT, opacity: 0 }, transition: shouldReduceMotion
                        ? { duration: 0 }
                        : { duration: CONTENT_DURATION, ease: EASE_REVEAL }, children: content }, state) }), _jsx("span", { "aria-live": "polite", role: "status", className: "sr-only", children: announcement })] }));
}
