// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconArrowRight, IconBookmark, IconDocument, SPRING_ENTRANCE, SPRING_SNAPPY, VIEWPORT, EASE_OUT, } from "./empty-state-kit.js";
const ITEMS = [
    { id: 'a', title: 'Rate limits and retries', meta: 'Reference · 6 min' },
    { id: 'b', title: 'Rotating a signing secret', meta: 'Guide · 3 min' },
    { id: 'c', title: 'Idempotency keys explained', meta: 'Concept · 8 min' },
];
export function SavedEmpty({ panelTitle = 'Saved', title = 'Nothing saved yet', description = 'Saving keeps a page one keystroke away instead of one search away. Try it on any of these — the bookmark is the whole gesture.', items = ITEMS, browseLabel = 'Browse the library', onSave, variant = 'Teach', className, }) {
    const [saved, setSaved] = React.useState([]);
    const reduced = useReducedMotion();
    function toggle(id) {
        const next = saved.includes(id) ? saved.filter((value) => value !== id) : [...saved, id];
        setSaved(next);
        onSave?.(id, next.includes(id));
    }
    return (_jsx(EmptyPanel, { title: panelTitle, meta: `${saved.length} item${saved.length === 1 ? '' : 's'}`, toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 dark:border-white/[0.09]", children: [_jsx("span", { className: "text-neutral-400 [&_svg]:size-3.5 dark:text-neutral-500", children: _jsx(IconBookmark, {}) }), _jsx(motion.span, { initial: reduced ? false : { opacity: 0, y: -6 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT, transition: SPRING_SNAPPY, className: "font-mono text-[12.5px] tabular-nums text-neutral-700 dark:text-neutral-300", children: saved.length }, saved.length)] }), className: className, children: _jsx(EmptyState, { icon: _jsx(IconBookmark, {}), backdrop: "corners", tone: saved.length ? 'positive' : 'neutral', title: saved.length ? `${saved.length} saved` : title, description: saved.length
                ? 'They are in the sidebar under Saved, on every device you sign in on.'
                : description, actions: _jsx(EmptyAction, { emphasis: saved.length ? 'secondary' : 'primary', trailing: _jsx(IconArrowRight, {}), children: browseLabel }), footnote: variant === 'Teach' ? 'The bookmark on any row does the same thing.' : undefined, children: variant === 'Teach' && (_jsx("ul", { className: "flex w-full max-w-[420px] flex-col gap-1 text-left", children: items.map((item, index) => {
                    const isSaved = saved.includes(item.id);
                    return (_jsxs(motion.li, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 8 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.15 } : { ...SPRING_ENTRANCE, delay: 0.05 * index }, className: cn('flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-200', isSaved
                            ? 'border-black/[0.12] bg-black/[0.025] dark:border-white/20 dark:bg-white/[0.05]'
                            : 'border-black/[0.07] dark:border-white/[0.09]'), children: [_jsx("span", { className: "shrink-0 text-neutral-300 [&_svg]:size-4 dark:text-neutral-600", children: _jsx(IconDocument, {}) }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "block truncate text-[13.5px] font-medium text-neutral-800 dark:text-neutral-100", children: item.title }), _jsx("span", { className: "block truncate text-[12.5px] text-neutral-600 dark:text-neutral-400", children: item.meta })] }), _jsxs(motion.button, { type: "button", "aria-pressed": isSaved, "aria-label": isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`, onClick: () => toggle(item.id), whileTap: reduced ? undefined : { scale: 0.88 }, transition: SPRING_SNAPPY, className: cn('relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-[9px] transition-colors duration-150', 'hover:bg-black/[0.05] focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-neutral-950', 'dark:hover:bg-white/[0.08] dark:focus-visible:ring-neutral-300', isSaved
                                    ? 'text-neutral-900 dark:text-neutral-50'
                                    : 'text-neutral-600 dark:text-neutral-400', '[&_svg]:size-[15px]'), children: [_jsx(AnimatePresence, { initial: false, children: isSaved && !reduced && (_jsx(motion.span, { "aria-hidden": true, initial: { scale: 0.6, opacity: 0.45 }, whileInView: { scale: 1.8, opacity: 0 }, viewport: VIEWPORT, transition: { duration: 0.45, ease: EASE_OUT }, className: "absolute size-5 rounded-full bg-neutral-900/25 dark:bg-white/25" }, "ping")) }), _jsx(motion.span, { animate: { scale: isSaved ? 1 : 0.92, y: isSaved ? -1 : 0 }, transition: SPRING_SNAPPY, className: "relative", children: _jsx(IconBookmark, {}) })] })] }, item.id));
                }) })) }) }));
}
