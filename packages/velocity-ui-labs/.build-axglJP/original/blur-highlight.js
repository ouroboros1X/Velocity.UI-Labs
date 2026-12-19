"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
function segmentText(text, phrases) {
    const unique = [...new Set(phrases.map(x => x.trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
    if (!unique.length)
        return [{ text, highlight: false }];
    const matcher = new RegExp(`(${unique.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    return text.split(matcher).filter(Boolean).map(value => ({ text: value, highlight: unique.some(x => x.toLowerCase() === value.toLowerCase()) }));
}
/** Reveal a text passage from blur and sweep a highlight over selected phrases. */
export function BlurHighlight({ children, highlightedBits = [], highlightColor = "#ffb36b", highlightTextColor = "inherit", variant = "block", highlightRadius = "0.2em", highlightPadding = "0.15em", blurAmount = 8, inactiveOpacity = 0.3, blurDelay = 0, blurDuration = 0.8, stagger = 0, highlightDelay = 0.4, highlightDuration = 1, highlightStagger = 0.15, highlightDirection = "left", viewportOptions = {}, hoverFocus = 0.35, fontSize, fontWeight, lineHeight, align, as = "span", className, style, ...props }) {
    const root = React.useRef(null);
    const [visible, setVisible] = React.useState(false);
    const [focused, setFocused] = React.useState(null);
    const once = viewportOptions.once ?? true;
    const amount = Math.max(0, Math.min(1, viewportOptions.amount ?? 0.5));
    React.useEffect(() => {
        const node = root.current;
        if (!node || !("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            setVisible(entry.isIntersecting);
            if (entry.isIntersecting && once)
                observer.disconnect();
        }, { threshold: amount, rootMargin: viewportOptions.margin ?? "-20%" });
        observer.observe(node);
        return () => observer.disconnect();
    }, [amount, once, viewportOptions.margin]);
    const segments = segmentText(children, highlightedBits);
    const wordSegments = segments.flatMap((segment, segmentIndex) => {
        if (segment.highlight)
            return [{ text: segment.text, highlight: true, id: `${segmentIndex}-phrase` }];
        return segment.text.split(/(\s+)/).filter(Boolean).map((text, wordIndex) => ({ text, highlight: false, id: `${segmentIndex}-${wordIndex}-${text}` }));
    });
    const Tag = as;
    const direction = highlightDirection === "right" ? "to left" : highlightDirection === "top" ? "to bottom" : highlightDirection === "bottom" ? "to top" : "to right";
    return _jsxs(Tag, { ref: root, ...props, className: ["bh-root", className].filter(Boolean).join(" "), "data-variant": variant, "data-reveal": visible ? "shown" : "hidden", style: { display: "block", color: "currentColor", fontSize, fontWeight, lineHeight, textAlign: align, ...style }, children: [wordSegments.map((word, index) => {
                const dim = focused !== null && !word.highlight ? 1 - Math.max(0, Math.min(1, hoverFocus)) * 0.65 : 1;
                return word.highlight ? _jsx("mark", { onMouseEnter: () => setFocused(index), onMouseLeave: () => setFocused(null), onFocus: () => setFocused(index), onBlur: () => setFocused(null), style: { "--bh-color": highlightColor, "--bh-text": highlightTextColor, "--bh-radius": typeof highlightRadius === "number" ? `${highlightRadius}px` : highlightRadius, "--bh-pad": typeof highlightPadding === "number" ? `${highlightPadding}px` : highlightPadding, "--bh-duration": `${highlightDuration}s`, "--bh-delay": `${highlightDelay + index * highlightStagger}s`, "--bh-direction": direction, opacity: dim }, children: word.text }, `${word.id}-${index}`) : _jsx("span", { className: "bh-word", style: { "--bh-blur": `${blurAmount}px`, "--bh-blur-delay": `${blurDelay + index * stagger}s`, "--bh-blur-duration": `${blurDuration}s`, opacity: dim }, children: word.text }, `${word.id}-${index}`);
            }), _jsx("style", { children: `.bh-root .bh-word{display:inline;filter:blur(var(--bh-blur));opacity:${inactiveOpacity};transition:opacity .18s ease,filter var(--bh-blur-duration) ease var(--bh-blur-delay),opacity var(--bh-blur-duration) ease var(--bh-blur-delay)}[data-reveal="shown"] .bh-word{filter:blur(0);opacity:1}.bh-root mark{position:relative;z-index:0;isolation:isolate;display:inline;color:inherit;background:transparent;border-radius:var(--bh-radius);padding-inline:var(--bh-pad)}.bh-root mark:before{content:"";position:absolute;inset:0;z-index:-1;background:var(--bh-color);border-radius:inherit;transform:scaleX(0);transform-origin:var(--bh-direction);transition:transform var(--bh-duration) cubic-bezier(.2,.8,.2,1) var(--bh-delay)}[data-reveal="shown"] mark:before{transform:scaleX(1)}.bh-root mark{color:var(--bh-text)}.bh-root[data-variant="marker"] mark:before{inset:45% 0 0}.bh-root[data-variant="underline"] mark:before{inset:auto 0 0;height:.12em}@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:.01ms!important;animation-duration:.01ms!important}}` })] });
}
