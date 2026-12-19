"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Reveal selectable text in a configurable character, word, or line sequence. */
export function StaggeredText({ text = "Build faster than ever", segmentBy = "words", separator, delay = 80, duration = .6, direction = "top", staggerDirection = "forward", blur = true, threshold = .1, rootMargin = "0px", exitOnScrollOut = false, respectReducedMotion = true, as = "p", onAnimationComplete, onExitComplete, className, style, ...props }) {
    const root = React.useRef(null);
    const [visible, setVisible] = React.useState(false);
    const [run, setRun] = React.useState(0);
    const reduce = React.useRef(false);
    const raw = separator ? text.split(separator).join("\n") : text;
    const segments = segmentBy === "lines" ? raw.split("\n") : segmentBy === "chars" ? Array.from(raw) : raw.split(/(\s+)/).filter(Boolean);
    const indexes = segments.map((_, i) => i).filter(i => /\S/.test(segments[i]));
    if (staggerDirection === "reverse")
        indexes.reverse();
    if (staggerDirection === "center")
        indexes.sort((a, b) => Math.abs(a - (segments.length - 1) / 2) - Math.abs(b - (segments.length - 1) / 2));
    const order = new Map(indexes.map((index, pos) => [index, pos]));
    React.useEffect(() => { if (respectReducedMotion)
        reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, [respectReducedMotion]);
    React.useEffect(() => {
        if (!root.current)
            return;
        let doneTimer;
        let wasVisible = false;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                setRun(x => x + 1);
                wasVisible = true;
                if (!reduce.current)
                    doneTimer = setTimeout(() => onAnimationComplete?.(), Math.max(0, delay) * (segments.length - 1) + Math.max(0, duration) * 1000);
            }
            else if (exitOnScrollOut && wasVisible) {
                setVisible(false);
                if (doneTimer)
                    clearTimeout(doneTimer);
                doneTimer = setTimeout(() => onExitComplete?.(), Math.max(0, duration) * 1000);
            }
        }, { threshold, rootMargin });
        observer.observe(root.current);
        return () => { observer.disconnect(); if (doneTimer)
            clearTimeout(doneTimer); };
    }, [text, threshold, rootMargin, exitOnScrollOut, delay, duration, onAnimationComplete, onExitComplete, segments.length]);
    const Tag = as;
    return _jsxs(Tag, { ref: root, ...props, "aria-label": text, "aria-busy": !visible, className: ["staggered-text", visible ? "staggered-text--visible" : "", className].filter(Boolean).join(" "), style: { whiteSpace: segmentBy === "lines" ? "pre-line" : "pre-wrap", ...style }, children: [_jsx("span", { "aria-hidden": "true", children: segments.map((segment, index) => segmentBy === "lines" ? _jsxs("span", { className: "staggered-text__line", children: [Array.from(segment).map((char, j) => _jsx("span", { className: "staggered-text__segment", style: { animationDelay: `${(order.get(index) ?? index) * delay}ms` }, children: char }, j)), index < segments.length - 1 && _jsx("br", {})] }, index) : _jsx("span", { className: "staggered-text__segment", style: { animationDelay: `${(order.get(index) ?? index) * delay}ms` }, children: segment }, index)) }, run), _jsx("style", { children: `.staggered-text__segment{display:inline-block;opacity:0;filter:${blur ? "blur(8px)" : "none"};transform:translate3d(0,${direction === "top" ? ".65em" : direction === "bottom" ? "-.65em" : "0"},0);animation-duration:${Math.max(.05, duration)}s;animation-fill-mode:both;animation-timing-function:cubic-bezier(.22,.75,.24,1)}.staggered-text--visible .staggered-text__segment{animation-name:${direction === "left" ? "stagger-from-left" : direction === "right" ? "stagger-from-right" : "stagger-from-y"}}.staggered-text__line{display:block}@keyframes stagger-from-y{to{opacity:1;filter:blur(0);transform:translateY(0)}}@keyframes stagger-from-left{from{opacity:0;filter:${blur ? "blur(8px)" : "none"};transform:translateX(-.65em)}to{opacity:1;filter:blur(0);transform:translateX(0)}}@keyframes stagger-from-right{from{opacity:0;filter:${blur ? "blur(8px)" : "none"};transform:translateX(.65em)}to{opacity:1;filter:blur(0);transform:translateX(0)}}@media(prefers-reduced-motion:reduce){.staggered-text__segment{opacity:1;filter:none;transform:none;animation:none!important}}` })] });
}
