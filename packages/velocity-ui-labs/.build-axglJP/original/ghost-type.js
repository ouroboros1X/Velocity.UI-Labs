"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A keyboard-friendly ghost completion field. Tab or click accepts the suggestion. */
export function GhostType({ value = "Build a thoughtful interface", suggestion = " with accessible components", suggestions, typeOnMount = true, typingMs = 54, placeholder = "Start typing…", hint = "Press Tab to accept", onAccept, className, ...props }) {
    const [typed, setTyped] = React.useState(typeOnMount ? "" : value);
    const [accepted, setAccepted] = React.useState(false);
    const [candidateIndex, setCandidateIndex] = React.useState(0);
    const activeSuggestion = suggestions?.[candidateIndex] ?? suggestion;
    const timer = React.useRef(null);
    const root = React.useRef(null);
    React.useEffect(() => {
        if (!typeOnMount || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setTyped(value);
            return;
        }
        let index = 0;
        let stopped = false;
        const step = () => {
            if (stopped)
                return;
            index += 1;
            setTyped(value.slice(0, index));
            if (index < value.length)
                timer.current = setTimeout(step, Math.max(16, typingMs));
        };
        timer.current = setTimeout(step, Math.max(16, typingMs));
        return () => { stopped = true; if (timer.current)
            clearTimeout(timer.current); };
    }, [value, typingMs, typeOnMount]);
    React.useEffect(() => {
        if (!suggestions || suggestions.length < 2 || accepted)
            return;
        const id = window.setInterval(() => setCandidateIndex(i => (i + 1) % suggestions.length), 3200);
        return () => window.clearInterval(id);
    }, [suggestions, accepted]);
    const accept = React.useCallback(() => {
        if (!activeSuggestion)
            return;
        const complete = typed + activeSuggestion;
        setTyped(complete);
        setAccepted(true);
        onAccept?.(complete);
    }, [activeSuggestion, onAccept, typed]);
    const handleKeyDown = (event) => {
        props.onKeyDown?.(event);
        if (event.defaultPrevented)
            return;
        if (event.key === "Tab" && !event.shiftKey && !accepted) {
            event.preventDefault();
            accept();
        }
        else if (event.key === "Escape" && accepted) {
            setAccepted(false);
            setTyped(value);
        }
    };
    const completion = !accepted && activeSuggestion ? activeSuggestion : "";
    return _jsxs("div", { ref: root, ...props, tabIndex: props.tabIndex ?? 0, onKeyDown: handleKeyDown, className: ["group relative w-full max-w-xl cursor-text rounded-xl border border-neutral-200 bg-white px-4 py-4 text-left shadow-sm outline-none transition focus-visible:border-orange-500 focus-visible:ring-2 focus-visible:ring-orange-500/30 dark:border-neutral-800 dark:bg-neutral-950", className].filter(Boolean).join(" "), children: [_jsxs("div", { className: "min-h-7 text-base leading-7 sm:text-lg", "aria-hidden": "true", children: [_jsx("span", { className: typed ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-400", children: typed || placeholder }), completion && _jsxs("button", { type: "button", tabIndex: -1, onClick: accept, className: "ml-1 cursor-pointer border-0 bg-transparent p-0 text-left text-neutral-400 transition-colors hover:text-orange-500 dark:text-neutral-600 dark:hover:text-orange-300", "aria-label": `Accept suggestion: ${typed}${completion}`, children: [_jsx("span", { children: completion }), _jsx("span", { className: "ml-0.5 inline-block h-5 w-px translate-y-1 animate-pulse bg-orange-500" })] })] }), _jsxs("span", { className: "sr-only", "aria-live": "polite", children: [typed, completion ? `, suggestion ${completion}` : ""] }), _jsxs("div", { className: "mt-2 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-500", children: [_jsx("span", { children: accepted ? "Suggestion accepted" : hint }), accepted && _jsx("button", { type: "button", tabIndex: -1, onClick: () => { setAccepted(false); setTyped(value); }, className: "rounded px-1.5 py-0.5 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:hover:bg-neutral-800 dark:hover:text-white", children: "Reset" })] })] });
}
