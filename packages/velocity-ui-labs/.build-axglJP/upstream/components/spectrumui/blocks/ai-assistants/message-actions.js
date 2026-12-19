// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, GitBranch, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { cn } from "../../../../lib/utils.js";
export function MessageActions({ content = '', feedback: feedbackProp, onCopy, onRegenerate, onFeedback, onBranch, variant = 'Ghost', className, }) {
    const [copied, setCopied] = useState(false);
    const [spinning, setSpinning] = useState(false);
    const [feedbackState, setFeedbackState] = useState(null);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const feedback = feedbackProp !== undefined ? feedbackProp : feedbackState;
    async function copy() {
        try {
            await navigator.clipboard.writeText(content);
        }
        catch { }
        onCopy?.(content);
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1600);
    }
    function regenerate() {
        setSpinning(true);
        setTimeout(() => setSpinning(false), 500);
        onRegenerate?.();
    }
    function rate(next) {
        const value = feedback === next ? null : next;
        setFeedbackState(value);
        onFeedback?.(value);
    }
    return (_jsxs("div", { role: "toolbar", "aria-label": "Message actions", className: cn('flex w-fit items-center gap-0.5 text-neutral-400 dark:text-neutral-500', 'opacity-100 transition-opacity duration-150 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/message:opacity-100 [@media(hover:hover)]:focus-within:opacity-100', variant === 'Pill' &&
            'rounded-full border border-black/[0.07] bg-white p-0.5 shadow-xs dark:border-white/[0.08] dark:bg-neutral-900', className), children: [_jsx(ActionButton, { label: copied ? 'Copied' : 'Copy message', onClick: copy, children: _jsxs("span", { className: "relative grid size-3.5 place-items-center", children: [_jsx(Copy, { className: cn('absolute size-3.5 transition-[opacity,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', copied ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-0') }), _jsx(Check, { className: cn('absolute size-3.5 text-emerald-600 transition-[opacity,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:text-emerald-400', copied ? 'opacity-100 blur-0' : 'opacity-0 blur-[2px]') })] }) }), _jsx(ActionButton, { label: "Regenerate", onClick: regenerate, children: _jsx(RefreshCw, { className: cn('size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]', spinning && 'rotate-180') }) }), _jsx(ActionButton, { label: "Good response", pressed: feedback === 'positive', onClick: () => rate('positive'), children: _jsx(ThumbsUp, { className: cn('size-3.5 transition-[transform,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', feedback === 'positive' && 'scale-110 fill-current text-neutral-800 dark:text-neutral-100') }) }), _jsx(ActionButton, { label: "Bad response", pressed: feedback === 'negative', onClick: () => rate('negative'), children: _jsx(ThumbsDown, { className: cn('size-3.5 transition-[transform,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', feedback === 'negative' && 'scale-110 fill-current text-neutral-800 dark:text-neutral-100') }) }), onBranch && (_jsx(ActionButton, { label: "Branch from here", onClick: onBranch, children: _jsx(GitBranch, { className: "size-3.5" }) }))] }));
}
function ActionButton({ label, pressed, onClick, children, }) {
    return (_jsx("button", { type: "button", title: label, "aria-label": label, "aria-pressed": pressed, onClick: onClick, className: "grid size-7 place-items-center rounded-md transition-[color,background-color,transform] duration-150 hover:bg-black/[0.04] hover:text-neutral-700 active:scale-[0.92] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200", children: children }));
}
export default MessageActions;
