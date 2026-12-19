// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — SkeletonReveal
 *
 * A placeholder that pulses while loading, then cross-fades and un-blurs into
 * the real content. The motion is the "Skeleton loader and reveal" recipe from
 * transitions.dev (Jakub Antalík): its namespaced `t-skel` CSS is embedded
 * verbatim (with one change — the content layer stays in flow so the slot
 * sizes itself), and this component drives the `is-pulsing` / `is-revealed` /
 * `is-resetting` classes from a `loading` prop, including the snap-back when
 * loading starts again.
 *
 * Dependencies: @/lib/utils
 *
 * @example
 * <SkeletonReveal loading={isLoading} skeleton={<RowSkeleton />}>
 *   <Row user={user} />
 * </SkeletonReveal>
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { cn } from "./utils.js";
// transitions.dev · skeleton-loader-and-reveal · content layer kept in flow
const CSS = `
.t-skel{position:relative}
.t-skel-skeleton{position:absolute;inset:0;z-index:1;opacity:1;filter:blur(0);transition:opacity var(--reveal-dur) var(--reveal-ease),filter var(--reveal-dur) var(--reveal-ease)}
.t-skel-content{position:relative;z-index:2;opacity:0;filter:blur(var(--reveal-blur));transition:opacity var(--reveal-dur) var(--reveal-ease),filter var(--reveal-dur) var(--reveal-ease)}
.t-skel.is-revealed .t-skel-skeleton{opacity:0;filter:blur(var(--reveal-blur))}
.t-skel.is-revealed .t-skel-content{opacity:1;filter:blur(0)}
.t-skel.is-resetting .t-skel-skeleton,.t-skel.is-resetting .t-skel-content{transition:none !important}
.t-skel-skeleton.is-pulsing > *{animation:t-skel-pulse var(--pulse-dur) ease-in-out var(--pulse-count)}
@keyframes t-skel-pulse{0%,100%{opacity:1}50%{opacity:var(--pulse-min)}}
@media (prefers-reduced-motion: reduce){.t-skel-skeleton,.t-skel-content{transition:none !important}.t-skel-skeleton.is-pulsing > *{animation:none !important}}
`;
export function SkeletonReveal({ loading, skeleton, children, pulseCount = 1, pulseDuration = 1000, revealDuration = 400, className, }) {
    const ref = React.useRef(null);
    const wasLoading = React.useRef(loading);
    // Replaying: snap back to the skeleton without animating the reverse
    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        if (loading && !wasLoading.current) {
            el.classList.add('is-resetting');
            void el.offsetWidth;
            el.classList.remove('is-resetting');
        }
        wasLoading.current = loading;
    }, [loading]);
    return (_jsxs(_Fragment, { children: [_jsx("style", { children: CSS }), _jsxs("div", { ref: ref, className: cn('t-skel', !loading && 'is-revealed', className), "aria-busy": loading || undefined, style: {
                    '--pulse-dur': `${pulseDuration}ms`,
                    '--pulse-count': pulseCount,
                    '--pulse-min': 0.5,
                    '--reveal-dur': `${revealDuration}ms`,
                    '--reveal-blur': '2px',
                    '--reveal-ease': 'ease-in-out',
                }, children: [_jsx("div", { className: cn('t-skel-skeleton', loading && 'is-pulsing'), "aria-hidden": true, children: skeleton }), _jsx("div", { className: "t-skel-content", children: children })] })] }));
}
