"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Split a phrase into lightweight glyphs and distort only those near the pointer. */
export function GlitchText({ text = "Glitch Text", colors = ["#00c8ff", "#ff3e9e", "#ffe45c"], textColor = "currentColor", fontSize = 80, fontWeight = 700, letterSpacing = -1, lineHeight = 1.2, radius = 250, textAlign = "center", autoFit = true, fadeIn = false, interactive = true, className, style, onPointerMove, onPointerLeave, ...props }) {
    const root = React.useRef(null);
    const glyphs = React.useRef([]);
    React.useLayoutEffect(() => { if (root.current)
        glyphs.current = Array.from(root.current.querySelectorAll(".velocity-glitch-text__glyph")); }, [text]);
    React.useLayoutEffect(() => {
        if (!autoFit || !root.current)
            return;
        const measure = () => { const visual = root.current?.querySelector(".velocity-glitch-text__visual"); if (!root.current || !visual)
            return; const width = Math.max(1, root.current.clientWidth); root.current.style.setProperty("--glitch-font-scale", `${Math.min(1, width / Math.max(width, visual.scrollWidth))}`); };
        const observer = new ResizeObserver(measure);
        observer.observe(root.current);
        measure();
        return () => observer.disconnect();
    }, [autoFit, text]);
    const lines = React.useMemo(() => text.split("|").map(line => line.trim()), [text]);
    const palette = colors.length ? colors : ["#00c8ff", "#ff3e9e", "#ffe45c"];
    const move = (event) => {
        onPointerMove?.(event);
        if (!interactive || event.pointerType === "touch" || event.defaultPrevented || !root.current)
            return;
        const x = event.clientX, y = event.clientY, reach = Math.max(1, radius);
        for (const node of glyphs.current) {
            const box = node.getBoundingClientRect(), dx = x - (box.left + box.width / 2), dy = y - (box.top + box.height / 2), distance = Math.hypot(dx, dy);
            const power = Math.max(0, 1 - distance / reach);
            node.style.setProperty("--glitch-power", power.toFixed(3));
            const offsetX = Math.max(0, Math.min(10, Math.abs(dx * power * .08))), offsetY = Math.max(0, Math.min(6, Math.abs(dy * power * .05)));
            node.style.setProperty("--glitch-x", `${Math.sign(dx || 1) * offsetX}px`);
            node.style.setProperty("--glitch-x-neg", `${Math.sign(dx || 1) * -offsetX}px`);
            node.style.setProperty("--glitch-y", `${Math.sign(dy || 1) * offsetY}px`);
            node.style.setProperty("--glitch-y-neg", `${Math.sign(dy || 1) * -offsetY}px`);
            node.style.setProperty("--glitch-shadow-x", `${power * 2}px`);
            node.style.setProperty("--glitch-shadow-x-neg", `${power * -2}px`);
        }
    };
    const leave = (event) => {
        onPointerLeave?.(event);
        glyphs.current.forEach(node => { node.style.setProperty("--glitch-power", "0"); node.style.setProperty("--glitch-x", "0px"); node.style.setProperty("--glitch-x-neg", "0px"); node.style.setProperty("--glitch-y", "0px"); node.style.setProperty("--glitch-y-neg", "0px"); node.style.setProperty("--glitch-shadow-x", "0px"); node.style.setProperty("--glitch-shadow-x-neg", "0px"); });
    };
    let glyphIndex = 0;
    const output = lines.map((line, lineIndex) => _jsx("span", { className: "velocity-glitch-text__line", children: Array.from(line).map((char, charIndex) => {
            const index = glyphIndex++;
            return _jsx("span", { "data-char": char === " " ? "\u00a0" : char, className: char === " " ? "velocity-glitch-text__space" : "velocity-glitch-text__glyph", style: { "--glitch-c1": palette[0], "--glitch-c2": palette[1 % palette.length], "--glitch-c3": palette[2 % palette.length], animationDelay: fadeIn ? `${index * 18}ms` : undefined }, children: char === " " ? "\u00a0" : char }, `${charIndex}-${char}`);
        }) }, `${lineIndex}-${line}`));
    return _jsxs("div", { ref: root, className: ["velocity-glitch-text", fadeIn ? "is-fading-in" : "", className].filter(Boolean).join(" "), role: "img", "aria-label": text.replaceAll("|", " "), onPointerMove: move, onPointerLeave: leave, style: { textAlign, color: textColor, fontSize, fontWeight, letterSpacing: typeof letterSpacing === "number" ? `${letterSpacing}px` : letterSpacing, lineHeight, ...style }, ...props, children: [_jsx("span", { className: "velocity-glitch-text__sr", children: text.replaceAll("|", " ") }), _jsx("span", { className: "velocity-glitch-text__visual", "aria-hidden": "true", children: output }), _jsx("style", { children: `.velocity-glitch-text{width:100%;overflow:hidden}.velocity-glitch-text__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.velocity-glitch-text__visual{display:flex;font-size:calc(1em * var(--glitch-font-scale,1));flex-direction:column;align-items:${textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start'};max-width:100%}.velocity-glitch-text__line{display:block;white-space:pre-wrap;overflow-wrap:anywhere}.velocity-glitch-text__glyph{position:relative;display:inline-block;isolation:isolate;transition:transform .12s ease,color .12s ease;text-shadow:var(--glitch-shadow-x,0px) 0 var(--glitch-c1),var(--glitch-shadow-x-neg,0px) 0 var(--glitch-c3)}.velocity-glitch-text__glyph::before,.velocity-glitch-text__glyph::after{content:attr(data-char);position:absolute;inset:0;pointer-events:none;opacity:var(--glitch-power,0);mix-blend-mode:screen;transition:opacity .1s,transform .1s}.velocity-glitch-text__glyph::before{color:var(--glitch-c1);transform:translate(var(--glitch-x,0),var(--glitch-y-neg,0))}.velocity-glitch-text__glyph::after{color:var(--glitch-c2);transform:translate(var(--glitch-x-neg,0),var(--glitch-y,0))}.velocity-glitch-text__space{display:inline-block;white-space:pre;width:.28em}.velocity-glitch-text.is-fading-in .velocity-glitch-text__glyph{animation:velocity-glitch-enter .48s both}@keyframes velocity-glitch-enter{from{opacity:0;filter:blur(5px);transform:translateY(.18em)}to{opacity:1;filter:none;transform:none}}@media(prefers-reduced-motion:reduce){.velocity-glitch-text__glyph,.velocity-glitch-text__glyph::before,.velocity-glitch-text__glyph::after{transition:none!important;animation:none!important}}` })] });
}
