// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsxs as _jsxs, jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Input } from "../../../ui/input.js";
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconArrowRight, IconSetting, IconTickSquare, SPRING_ENTRANCE, SPRING_FLUID, SPRING_SNAPPY, StatusDot, usePropState, VIEWPORT, } from "./empty-state-kit.js";
const STAGES = [
    { id: 'start', label: 'Window opened', at: '02:00 UTC' },
    { id: 'migrate', label: 'Migrating the primary', at: '02:12 UTC' },
    { id: 'verify', label: 'Verifying replicas', at: '~02:40 UTC' },
];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function MaintenanceEmpty({ panelTitle = 'Reports', title = 'Down for scheduled maintenance', description = 'We are moving the primary database. Reads are paused, writes are queued, and nothing you submitted has been dropped.', stages = STAGES, etaMinutes = 24, statusLabel = 'Live status page', onSubscribe, variant = 'In progress', className, }) {
    const [remaining, setRemaining] = usePropState(etaMinutes * 60, etaMinutes);
    const [email, setEmail] = React.useState('');
    const [subscribed, setSubscribed] = React.useState(false);
    const [error, setError] = React.useState(false);
    const inputId = React.useId();
    const reduced = useReducedMotion();
    React.useEffect(() => {
        if (variant !== 'In progress' || remaining <= 0)
            return;
        const tick = setTimeout(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
        return () => clearTimeout(tick);
    }, [remaining, variant, setRemaining]);
    const done = variant === 'Done';
    const scheduled = variant === 'Scheduled';
    const activeIndex = done ? stages.length : scheduled ? -1 : 1;
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    function submit(event) {
        event.preventDefault();
        const value = email.trim();
        if (!EMAIL.test(value)) {
            setError(true);
            return;
        }
        setError(false);
        setSubscribed(true);
        onSubscribe?.(value);
    }
    return (_jsx(EmptyPanel, { title: panelTitle, meta: done
            ? 'All systems normal'
            : scheduled
                ? 'Starts 02:00 UTC Sunday'
                : 'Maintenance in progress', toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 dark:border-white/[0.09]", children: [_jsx(StatusDot, { tone: done ? 'positive' : 'caution' }), _jsx("span", { className: "font-mono text-[12px] uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400", children: done ? 'operational' : scheduled ? 'planned' : 'degraded' })] }), className: className, children: _jsx(EmptyState, { icon: done ? _jsx(IconTickSquare, {}) : _jsx(IconSetting, {}), backdrop: "wave", tone: done ? 'positive' : 'caution', title: done ? 'Maintenance complete' : scheduled ? 'Maintenance is scheduled' : title, description: done
                ? 'Reports are live again and the queued writes have been applied in order.'
                : scheduled
                    ? 'The window is 40 minutes on Sunday at 02:00 UTC. Reports will be read-only for the middle 20 of those.'
                    : description, actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { emphasis: "secondary", trailing: _jsx(IconArrowRight, {}), children: statusLabel }), !done && _jsx(EmptyAction, { emphasis: "quiet", children: "Read the changelog" })] }), children: _jsxs("div", { className: "w-full max-w-[400px] text-left", children: [!done && !scheduled && (_jsxs("div", { className: "mb-4 flex items-baseline justify-center gap-2", children: [_jsxs("span", { className: "font-mono text-[26px] font-medium leading-none tabular-nums text-neutral-900 dark:text-neutral-50", children: [String(minutes).padStart(2, '0'), ":", String(seconds).padStart(2, '0')] }), _jsx("span", { className: "text-[13px] text-neutral-600 dark:text-neutral-400", children: "estimated remaining" })] })), _jsxs("ol", { className: "relative flex flex-col gap-3 pl-5", children: [_jsx("span", { "aria-hidden": true, className: "absolute left-[5px] top-1.5 h-[calc(100%-14px)] w-px bg-black/[0.09] dark:bg-white/[0.12]" }), stages.map((stage, index) => {
                                const complete = index < activeIndex;
                                const current = index === activeIndex;
                                return (_jsxs(motion.li, { initial: reduced ? { opacity: 0 } : { opacity: 0, x: -6 }, whileInView: { opacity: 1, x: 0 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.15 } : { ...SPRING_ENTRANCE, delay: 0.06 * index }, className: "relative", children: [_jsx("span", { "aria-hidden": true, className: cn('absolute -left-5 top-1 grid size-[11px] place-items-center rounded-full ring-2 ring-white dark:ring-neutral-950', complete
                                                ? 'bg-emerald-500'
                                                : current
                                                    ? 'bg-amber-500'
                                                    : 'bg-neutral-200 dark:bg-white/20') }), _jsx("p", { className: cn('text-[13.5px] font-medium', complete || current
                                                ? 'text-neutral-800 dark:text-neutral-100'
                                                : 'text-neutral-600 dark:text-neutral-400'), children: stage.label }), _jsx("p", { className: "font-mono text-[12.5px] text-neutral-600 dark:text-neutral-400", children: stage.at })] }, stage.id));
                            })] }), !done && (_jsx("div", { className: "mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]", children: _jsx(AnimatePresence, { initial: false, mode: "wait", children: subscribed ? (_jsxs(motion.p, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_SNAPPY, className: "flex items-center gap-2 text-[13.5px] text-emerald-700 dark:text-emerald-400", children: [_jsx("span", { className: "[&_svg]:size-4", children: _jsx(IconTickSquare, {}) }), "You will get one email when this is over. Not a newsletter."] }, "sent")) : (_jsxs(motion.form, { onSubmit: submit, noValidate: true, initial: reduced ? { opacity: 0 } : { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_FLUID, children: [_jsx("label", { htmlFor: inputId, className: "sr-only", children: "Email for maintenance updates" }), _jsxs("div", { className: "flex flex-col gap-2 sm:flex-row", children: [_jsx(Input, { id: inputId, type: "email", value: email, placeholder: "you@company.com", onChange: (event) => {
                                                    setEmail(event.target.value);
                                                    if (error)
                                                        setError(false);
                                                }, "aria-invalid": error, "aria-describedby": error ? `${inputId}-error` : undefined, className: cn('h-9 min-w-0 flex-1 rounded-xl border-black/[0.1] bg-white text-[14px] shadow-none dark:border-white/[0.12] dark:bg-white/[0.04]', error && 'border-red-500/60 dark:border-red-500/60') }), _jsx(EmptyAction, { type: "submit", emphasis: "secondary", className: "shrink-0", children: "Notify me" })] }), _jsx("div", { className: "min-h-[18px] pt-1.5", children: error && (_jsx("p", { id: `${inputId}-error`, className: "text-[12.5px] text-red-600 dark:text-red-400", children: "Enter an address like you@company.com" })) })] }, "form")) }) }))] }) }) }));
}
