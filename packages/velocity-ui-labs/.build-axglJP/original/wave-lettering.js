"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A lightweight animated text sea with wave swells, depth focus, and click strums. */
export function WaveLettering({ text = "FORM FOLLOWS FEELING ·", colors = ["#f8fafc", "#fdba74"], backgroundColor = "transparent", rows = 24, glyphSize = 13, amplitude = 1.2, wavelength = .7, speed = 1, direction = 0, horizon = .32, focusDepth = .3, focusRange = .16, depthOfField = .7, flow = .8, fog = .6, interactive = true, hoverFocus = true, clickStrum = true, strumStrength = 1, sustain = 1.6, paused = false, className, style, onPointerMove, onPointerLeave, onClick, children, ...props }) {
    const root = React.useRef(null);
    const canvas = React.useRef(null);
    const focus = React.useRef(null);
    const strum = React.useRef(null);
    const frame = React.useRef(null);
    const reduced = React.useRef(false);
    const visible = React.useRef(true);
    React.useEffect(() => {
        const node = root.current;
        const surface = canvas.current;
        if (!node || !surface)
            return;
        const ctx = surface.getContext("2d", { alpha: backgroundColor === "transparent" });
        if (!ctx)
            return;
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        reduced.current = media.matches;
        const resize = new ResizeObserver(() => draw(performance.now()));
        resize.observe(node);
        const observer = new IntersectionObserver(([entry]) => {
            visible.current = entry.isIntersecting;
            if (visible.current && !paused && !reduced.current)
                schedule();
        }, { threshold: .02 });
        observer.observe(node);
        const draw = (time) => {
            const box = node.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const width = Math.max(1, Math.round(box.width));
            const height = Math.max(1, Math.round(box.height));
            if (surface.width !== Math.round(width * dpr) || surface.height !== Math.round(height * dpr)) {
                surface.width = Math.round(width * dpr);
                surface.height = Math.round(height * dpr);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);
            if (backgroundColor !== "transparent") {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, width, height);
            }
            const safeRows = Math.max(2, Math.min(64, Math.floor(rows)));
            const horizonY = Math.max(.1, Math.min(.8, horizon)) * height;
            const gap = Math.max(1, (height - horizonY) / (safeRows - 1));
            const waveLength = Math.max(80, width * Math.max(.15, wavelength));
            const phase = reduced.current || paused ? 0 : time * .001 * speed;
            const strumNow = strum.current;
            const strumAge = strumNow ? (time - strumNow.at) / 1000 : Number.POSITIVE_INFINITY;
            const strumLive = strumAge >= 0 && strumAge < Math.max(.1, sustain);
            const phrase = `${text}   `;
            const driftSeconds = reduced.current || paused ? 0 : time * .001 * flow;
            for (let row = 0; row < safeRows; row++) {
                const depth = row / (safeRows - 1);
                const baseY = horizonY + gap * row;
                const focusDepthNow = hoverFocus && focus.current !== null ? focus.current : focusDepth;
                const blur = Math.max(0, Math.min(12, Math.abs(depth - focusDepthNow) / Math.max(.02, focusRange) * depthOfField * 3));
                const alpha = Math.max(.08, Math.exp(-Math.max(0, fog) * depth));
                const size = Math.max(5, glyphSize * (.4 + (1 - depth) * .6));
                const rowAmplitude = amplitude * gap * (1 - depth * .35);
                const wavePhase = depth * Math.PI * 1.35 + phase + direction * Math.PI / 180;
                ctx.font = `500 ${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
                ctx.textBaseline = "middle";
                ctx.globalAlpha = alpha;
                ctx.filter = blur > .05 ? `blur(${blur}px)` : "none";
                ctx.fillStyle = depth < .48 ? colors[0] : colors[1];
                const phraseWidth = Math.max(1, ctx.measureText(phrase).width);
                const drift = ((driftSeconds * size * 1.5) % phraseWidth + phraseWidth) % phraseWidth;
                for (let x = -phraseWidth - drift; x < width + phraseWidth; x += phraseWidth) {
                    let y = baseY + Math.sin((x / waveLength) * Math.PI * 2 + wavePhase) * rowAmplitude;
                    if (strumLive && strumNow) {
                        const radius = strumAge * waveLength * .62;
                        const distance = Math.abs(x - strumNow.x);
                        const ring = Math.exp(-Math.pow((distance - radius) / Math.max(16, gap * 2), 2));
                        y += Math.sin(strumAge * 13 - distance / 24) * ring * strumStrength * gap * .8;
                    }
                    ctx.fillText(phrase, x, y);
                }
            }
            ctx.globalAlpha = 1;
            ctx.filter = "none";
        };
        const tick = (time) => {
            frame.current = null;
            draw(time);
            if (!paused && !reduced.current && visible.current)
                frame.current = requestAnimationFrame(tick);
        };
        const schedule = () => { if (frame.current === null && !paused && !reduced.current && visible.current)
            frame.current = requestAnimationFrame(tick); };
        const onMotionChange = () => { reduced.current = media.matches; if (reduced.current) {
            if (frame.current !== null)
                cancelAnimationFrame(frame.current);
            frame.current = null;
            draw(performance.now());
        }
        else
            schedule(); };
        media.addEventListener("change", onMotionChange);
        draw(performance.now());
        if (!paused && !reduced.current)
            schedule();
        return () => {
            media.removeEventListener("change", onMotionChange);
            resize.disconnect();
            observer.disconnect();
            if (frame.current !== null)
                cancelAnimationFrame(frame.current);
        };
    }, [amplitude, backgroundColor, colors, depthOfField, direction, flow, focusDepth, focusRange, fog, glyphSize, horizon, hoverFocus, paused, rows, speed, strumStrength, sustain, text, wavelength]);
    const move = (event) => {
        onPointerMove?.(event);
        if (!interactive || event.pointerType === "touch" || event.defaultPrevented || !root.current)
            return;
        const rect = root.current.getBoundingClientRect();
        focus.current = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
    };
    const leave = (event) => { onPointerLeave?.(event); focus.current = null; };
    const click = (event) => {
        onClick?.(event);
        if (!clickStrum || event.defaultPrevented || !root.current)
            return;
        const rect = root.current.getBoundingClientRect();
        strum.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, at: performance.now() };
    };
    return _jsxs("div", { ref: root, className: ["velocity-wave-lettering", paused ? "is-paused" : "", className].filter(Boolean).join(" "), role: "img", "aria-label": `${text}, animated text wave`, onPointerMove: move, onPointerLeave: leave, onClick: click, style: { backgroundColor, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, className: "velocity-wave-lettering__canvas", "aria-hidden": "true" }), _jsx("span", { className: "velocity-wave-lettering__sr", children: text }), children && _jsx("div", { className: "velocity-wave-lettering__overlay", children: children }), _jsx("style", { children: `.velocity-wave-lettering{position:relative;display:block;width:100%;min-height:240px;overflow:hidden;isolation:isolate}.velocity-wave-lettering__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-wave-lettering__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.velocity-wave-lettering__overlay{position:absolute;inset:0;z-index:1;display:grid;place-items:center;pointer-events:none}@media(prefers-reduced-motion:reduce){.velocity-wave-lettering__canvas{animation:none!important}}` })] });
}
