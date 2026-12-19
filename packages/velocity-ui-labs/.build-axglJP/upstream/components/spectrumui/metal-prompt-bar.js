// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — MetalPromptBar
 *
 * An AI prompt bar whose send button wears a live liquid-metal ring painted by
 * `metal-fx` (Jakub Antalík, MIT, https://metal.jakubantalik.com). The chips
 * beside it are passed to MetalFx as reflection targets, so in dark mode they
 * pick up a soft mirrored glint of the ring — the composer from the metal-fx
 * showcase, wired for React state: auto-growing textarea, Enter to send,
 * Shift+Enter for newlines, and a disabled send state while empty.
 *
 * Dependencies: metal-fx, lucide-react, @/lib/utils
 *
 * @example
 * <MetalPromptBar onSubmit={(text) => ask(text)} />
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { MetalFx } from 'metal-fx';
import { ArrowUp, Paperclip } from 'lucide-react';
import { cn } from "../../lib/utils.js";
import { useSurfaceTheme } from "./use-surface-theme.js";
export function MetalPromptBar({ placeholder = 'Build anything…', chips = ['Agent', 'Auto'], preset = 'chromatic', theme = 'auto', onSubmit, onChipClick, maxRows = 6, className, }) {
    const resolved = useSurfaceTheme(theme);
    const [text, setText] = React.useState('');
    const textareaRef = React.useRef(null);
    // Stable refs per chip so MetalFx can paint reflections onto them
    const chipRefs = React.useMemo(() => chips.map(() => React.createRef()), [chips]);
    const canSend = text.trim().length > 0;
    const resize = (el) => {
        el.style.height = '0px';
        const line = parseFloat(getComputedStyle(el).lineHeight) || 24;
        el.style.height = `${Math.min(el.scrollHeight, line * maxRows)}px`;
    };
    const submit = () => {
        if (!canSend)
            return;
        onSubmit?.(text.trim());
        setText('');
        const el = textareaRef.current;
        if (el) {
            el.value = '';
            resize(el);
        }
    };
    return (_jsxs("div", { className: cn('w-full rounded-[22px] border border-black/8 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-neutral-900 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]', className), children: [_jsx("textarea", { ref: textareaRef, rows: 1, value: text, placeholder: placeholder, "aria-label": "Prompt", onChange: (event) => {
                    setText(event.target.value);
                    resize(event.target);
                }, onKeyDown: (event) => {
                    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                        event.preventDefault();
                        submit();
                    }
                }, className: "block w-full resize-none bg-transparent px-1 pt-1 text-[15px] leading-6 text-neutral-900 outline-hidden placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500" }), _jsxs("div", { className: "mt-2 flex items-center gap-2", children: [_jsx("button", { type: "button", "aria-label": "Attach", className: "flex size-9 items-center justify-center rounded-full border border-black/8 text-neutral-600 transition-colors hover:bg-black/4 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/6", children: _jsx(Paperclip, { className: "size-4" }) }), chips.map((chip, index) => (_jsx("button", { ref: chipRefs[index], type: "button", onClick: () => onChipClick?.(chip), className: "h-9 rounded-full border border-black/8 px-3.5 text-[13px] font-medium text-neutral-700 transition-colors hover:bg-black/4 dark:border-white/10 dark:text-neutral-200 dark:hover:bg-white/6", children: chip }, chip))), _jsx("span", { className: "ms-auto hidden text-xs text-neutral-400 sm:block dark:text-neutral-500", children: "Enter to send" }), _jsx(MetalFx, { variant: "circle", preset: preset, theme: resolved, reflectionTargets: chipRefs, className: cn('inline-flex', !canSend && 'opacity-70'), children: _jsx("button", { type: "button", "aria-label": "Send", disabled: !canSend, onClick: submit, className: "flex size-9 items-center justify-center rounded-full text-neutral-900 transition-transform active:scale-95 disabled:cursor-not-allowed dark:text-white", children: _jsx(ArrowUp, { className: "size-4" }) }) })] })] }));
}
