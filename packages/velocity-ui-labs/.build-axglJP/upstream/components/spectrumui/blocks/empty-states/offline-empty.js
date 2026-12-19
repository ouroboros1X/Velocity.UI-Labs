// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconDanger, IconShieldDone, IconSwap, IconTickSquare, SPRING_FLUID, StatusDot, usePropState, } from "./empty-state-kit.js";
export function OfflineEmpty({ panelTitle = 'Dashboard', title = 'You are offline', description = 'The last data you saw is still on screen and still yours to read. Anything you change is queued and sent the moment the connection is back.', retryIn = 5, attempts = 2, cachedNote = 'Showing data cached 4 minutes ago', retryLabel = 'Retry now', onRetry, variant = 'Offline', className, }) {
    const [seconds, setSeconds] = usePropState(retryIn, `${variant}:${retryIn}`);
    const [tries, setTries] = usePropState(attempts, `${variant}:${attempts}`);
    const [state, setState] = usePropState(variant, variant);
    const reduced = useReducedMotion();
    /* The countdown only runs while offline, and reaching zero is an automatic
       attempt that fails — you are still offline. Only the reader's own retry
       succeeds, so the panel does not quietly heal itself while nobody is
       looking at it. */
    React.useEffect(() => {
        if (state !== 'Offline')
            return;
        const tick = setTimeout(() => {
            if (seconds > 1) {
                setSeconds((value) => value - 1);
                return;
            }
            setSeconds(retryIn);
            setTries((value) => value + 1);
        }, 1000);
        return () => clearTimeout(tick);
    }, [seconds, state, retryIn, setSeconds, setTries]);
    /* The Reconnecting variant resolves on its own, the same way a real attempt
       in flight does. */
    React.useEffect(() => {
        if (state !== 'Reconnecting')
            return;
        const settle = setTimeout(() => setState('Restored'), reduced ? 250 : 1200);
        return () => clearTimeout(settle);
    }, [state, reduced, setState]);
    function retry() {
        if (state === 'Reconnecting')
            return;
        setTries((value) => value + 1);
        setState('Reconnecting');
        onRetry?.();
    }
    const restored = state === 'Restored';
    const busy = state === 'Reconnecting';
    return (_jsx(EmptyPanel, { title: panelTitle, meta: restored ? 'Live' : `${tries} failed attempt${tries === 1 ? '' : 's'}`, toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 dark:border-white/[0.09]", children: [_jsx(StatusDot, { tone: restored ? 'positive' : busy ? 'caution' : 'critical' }), _jsx("span", { className: "font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400", children: restored ? 'online' : busy ? 'connecting' : 'offline' })] }), className: className, children: _jsx(AnimatePresence, { initial: false, mode: "wait", children: _jsx(motion.div, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: reduced ? { opacity: 0 } : { opacity: 0, y: -8 }, transition: SPRING_FLUID, children: _jsx(EmptyState, { icon: restored ? _jsx(IconTickSquare, {}) : _jsx(IconDanger, {}), backdrop: "shards", tone: restored ? 'positive' : 'caution', title: restored ? 'Back online' : busy ? 'Reconnecting…' : title, description: restored
                        ? 'Everything you queued while offline has been sent. Nothing was lost.'
                        : description, actions: restored ? (_jsx(EmptyAction, { emphasis: "secondary", icon: _jsx(IconSwap, {}), onClick: () => {
                            setState('Offline');
                            setSeconds(retryIn);
                        }, children: "Drop the connection again" })) : (_jsxs(_Fragment, { children: [_jsx(EmptyAction, { onClick: retry, disabled: busy, children: busy ? 'Trying…' : retryLabel }), _jsx(EmptyAction, { emphasis: "quiet", children: "Work offline" })] })), footnote: restored ? undefined : (_jsxs("span", { className: "inline-flex items-center gap-1.5", children: [_jsx("span", { className: "text-neutral-400 [&_svg]:size-3.5 dark:text-neutral-500", children: _jsx(IconShieldDone, {}) }), cachedNote] })), children: !restored && (_jsxs("div", { className: cn('flex items-center gap-2.5 rounded-full border border-black/[0.08] px-3 py-1.5', 'dark:border-white/[0.1]'), children: [_jsx("span", { className: "text-[13px] text-neutral-600 dark:text-neutral-400", children: busy ? 'Attempt in flight' : 'Next attempt in' }), !busy && (_jsxs("span", { className: "font-mono text-[13.5px] font-medium tabular-nums text-neutral-900 dark:text-neutral-50", children: [String(Math.max(0, seconds)).padStart(2, '0'), "s"] })), busy && _jsx(Spinner, {})] })) }) }, restored ? 'restored' : 'offline') }) }));
}
function Spinner() {
    const reduced = useReducedMotion();
    return (_jsx(motion.span, { "aria-hidden": true, animate: reduced ? undefined : { rotate: 360 }, transition: { duration: 0.8, repeat: Infinity, ease: 'linear' }, className: "size-3.5 rounded-full border-[1.5px] border-neutral-300 border-t-neutral-800 dark:border-white/20 dark:border-t-neutral-100" }));
}
