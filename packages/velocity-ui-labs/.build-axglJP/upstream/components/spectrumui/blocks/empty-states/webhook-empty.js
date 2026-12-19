// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconActivity, IconArrowRight, IconTickSquare, SPRING_ENTRANCE, StatusDot, usePropState, EASE_IN_OUT, EASE_OUT, } from "./empty-state-kit.js";
const FIRST_EVENT = {
    id: 'evt_2Nc41LpQ',
    type: 'invoice.paid',
    status: 200,
    at: 'just now',
};
export function WebhookEmpty({ panelTitle = 'Webhook endpoint', title = 'Listening for your first event', description = 'This endpoint is live and has not been called yet. Send anything to it — the first delivery appears here with its payload and response.', endpoint = 'https://api.spectrumhq.in/hooks/9f3a1c', snippet = 'curl -X POST $ENDPOINT -d \'{"type":"ping"}\'', testLabel = 'Send test event', firstEvent = FIRST_EVENT, onTest, variant = 'Listening', className, }) {
    const [events, setEvents] = usePropState(variant === 'Received' ? [firstEvent] : [], variant);
    const [waiting, setWaiting] = React.useState(false);
    const reduced = useReducedMotion();
    const timer = React.useRef(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    function sendTest() {
        if (waiting)
            return;
        setWaiting(true);
        onTest?.();
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            setWaiting(false);
            setEvents((current) => [firstEvent, ...current]);
        }, reduced ? 200 : 850);
    }
    const live = events.length === 0;
    return (_jsx(EmptyPanel, { title: panelTitle, meta: endpoint, toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2 py-1 dark:border-white/[0.09]", children: [_jsx(StatusDot, { tone: live ? 'caution' : 'positive' }), _jsx("span", { className: "font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400", children: live ? 'waiting' : 'active' })] }), className: className, children: _jsx(EmptyState, { icon: _jsx(IconActivity, {}), backdrop: "pulse", tone: live ? 'neutral' : 'positive', badge: live ? _jsx(Pulse, {}) : undefined, title: live ? title : `${events.length} event received`, description: live
                ? description
                : 'Deliveries are retried for 24 hours with exponential backoff. Replay any of them from the log.', actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { onClick: sendTest, disabled: waiting, children: waiting ? 'Sending…' : testLabel }), _jsx(EmptyAction, { emphasis: "quiet", trailing: _jsx(IconArrowRight, {}), children: "Signature verification" })] }), children: _jsxs("div", { className: "w-full max-w-[460px] text-left", children: [_jsx("code", { className: "block overflow-x-auto whitespace-nowrap rounded-xl border border-black/[0.08] bg-neutral-50 px-3 py-2 font-mono text-[12.5px] text-neutral-600 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-neutral-300", children: snippet }), _jsxs("div", { className: "mt-2 flex flex-col gap-1.5", children: [_jsx(AnimatePresence, { initial: false, children: events.map((event) => (_jsxs(motion.div, { layout: true, initial: reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0 }, transition: SPRING_ENTRANCE, className: "flex min-w-0 items-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-3 py-2", children: [_jsx("span", { className: "shrink-0 text-emerald-600 [&_svg]:size-4 dark:text-emerald-400", children: _jsx(IconTickSquare, {}) }), _jsx("span", { className: "min-w-0 flex-1 truncate font-mono text-[13px] text-neutral-700 dark:text-neutral-200", children: event.type }), _jsxs("span", { className: "shrink-0 font-mono text-[12.5px] tabular-nums text-neutral-600 dark:text-neutral-400", children: [event.status, " \u00B7 ", event.at] })] }, event.id))) }), live && (_jsxs("div", { className: cn('flex items-center gap-2.5 rounded-xl border border-dashed border-black/[0.12] px-3 py-2', 'dark:border-white/[0.14]'), children: [_jsx(Equaliser, { running: !reduced }), _jsx("span", { className: "text-[12.5px] text-neutral-600 dark:text-neutral-400", children: "no deliveries yet" })] }))] })] }) }) }));
}
/** The one loop in the set: a listening indicator is a loading indicator. */
function Equaliser({ running }) {
    return (_jsx("span", { "aria-hidden": true, className: "flex h-3.5 shrink-0 items-end gap-[3px]", children: [0, 1, 2].map((bar) => (_jsx(motion.span, { animate: running ? { scaleY: [0.35, 1, 0.35] } : { scaleY: 0.5 }, transition: running
                ? { duration: 1.1, repeat: Infinity, ease: EASE_IN_OUT, delay: bar * 0.14 }
                : { duration: 0 }, style: { originY: 1 }, className: "h-full w-[3px] rounded-full bg-neutral-300 dark:bg-white/25" }, bar))) }));
}
function Pulse() {
    const reduced = useReducedMotion();
    return (_jsxs("span", { className: "relative grid size-4 place-items-center", children: [!reduced && (_jsx(motion.span, { "aria-hidden": true, animate: { scale: [1, 2.1], opacity: [0.5, 0] }, transition: { duration: 1.6, repeat: Infinity, ease: EASE_OUT }, className: "absolute size-2 rounded-full bg-amber-500" })), _jsx("span", { className: "relative size-2 rounded-full bg-amber-500" })] }));
}
