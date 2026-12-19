"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Simulate a damped 2D ripple surface and translate wave height into ASCII ink. */
export function AsciiRipple({ text = "WAVES CARRY EVERY LETTER ·", chars = "·.,:;-~=+*%#@", color = "currentColor", rippleColor = "#fb923c", troughColor = "#9a3412", backgroundColor = "transparent", fontSize = 16, lineHeight = 1.2, resolution = 3, speed = .55, damping = .045, viscosity = .4, dropStrength = 1.2, dropRadius = 26, dragStrength = .3, dragRadius = 16, rain = 0, rainStrength = .6, sensitivity = 2.2, slopeGain = 1, scramble = 1, scrambleSpeed = 90, interactive = true, paused = false, dpr = 2, rippleRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerLeave, onClick, ...props }) {
    const root = React.useRef(null);
    const canvas = React.useRef(null);
    const dropRef = React.useRef(() => { });
    const calmRef = React.useRef(() => { });
    const lastPoint = React.useRef(null);
    const frame = React.useRef(null);
    const reduced = React.useRef(false);
    const pointerActive = React.useRef(false);
    const rowText = text.trim() || "·";
    const cellW = Math.max(5, fontSize * .62 + resolution);
    const cellH = Math.max(8, fontSize * Math.max(.8, lineHeight));
    React.useImperativeHandle(rippleRef, () => ({ drop: (x, y, strength, radius) => dropRef.current(x, y, strength, radius), calm: () => calmRef.current() }), []);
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
        let width = 0, height = 0, cols = 0, rows = 0;
        let current = new Float32Array(0), previous = new Float32Array(0), next = new Float32Array(0);
        let lastTime = 0, lastRain = 0;
        let visible = true;
        const resize = () => {
            const rect = node.getBoundingClientRect();
            width = Math.max(1, rect.width);
            height = Math.max(1, rect.height);
            const ratio = Math.min(Math.max(1, dpr), window.devicePixelRatio || 1, 2);
            surface.width = Math.round(width * ratio);
            surface.height = Math.round(height * ratio);
            cols = Math.max(2, Math.ceil(width / cellW));
            rows = Math.max(2, Math.ceil(height / cellH));
            current = new Float32Array(cols * rows);
            previous = new Float32Array(cols * rows);
            next = new Float32Array(cols * rows);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw(performance.now());
        };
        const impulse = (x, y, strength = dropStrength, radius = dropRadius) => {
            if (!cols || !rows)
                return;
            const gx = x / Math.max(1, width) * (cols - 1);
            const gy = y / Math.max(1, height) * (rows - 1);
            const rx = Math.max(1, radius / cellW);
            const ry = Math.max(1, radius / cellH);
            const reach = Math.ceil(Math.max(rx, ry) * 3);
            for (let row = Math.max(1, Math.floor(gy - reach)); row < Math.min(rows - 1, gy + reach); row++) {
                for (let col = Math.max(1, Math.floor(gx - reach)); col < Math.min(cols - 1, gx + reach); col++) {
                    const dx = (col - gx) / rx, dy = (row - gy) / ry;
                    current[row * cols + col] += strength * Math.exp(-(dx * dx + dy * dy) * 1.7);
                }
            }
        };
        dropRef.current = impulse;
        calmRef.current = () => { current.fill(0); previous.fill(0); next.fill(0); draw(performance.now()); };
        const draw = (time) => {
            ctx.clearRect(0, 0, width, height);
            if (backgroundColor !== "transparent") {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, width, height);
            }
            ctx.font = `400 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
            ctx.textBaseline = "top";
            const source = `${rowText}   `;
            const glyphs = Array.from(chars || ".");
            const scrambleStep = Math.max(20, scrambleSpeed);
            const scrambleTick = Math.floor(time / scrambleStep);
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const index = row * cols + col;
                    const h = current[index];
                    const left = current[row * cols + Math.max(0, col - 1)];
                    const right = current[row * cols + Math.min(cols - 1, col + 1)];
                    const up = current[Math.max(0, row - 1) * cols + col];
                    const down = current[Math.min(rows - 1, row + 1) * cols + col];
                    const slope = Math.abs(right - left) + Math.abs(down - up);
                    const energy = Math.max(0, Math.min(1, Math.abs(h) * sensitivity * .24 + slope * slopeGain * .3));
                    const refraction = Math.round((h * 2 + (right - left) * .4) * 1.4);
                    const baseIndex = (col + refraction + row * Math.floor(width / cellW)) % source.length;
                    let glyph = source[(baseIndex + source.length) % source.length];
                    if (energy > .25 && glyphs.length) {
                        const hash = (index * 9301 + scrambleTick * 49297) % 233280;
                        const pick = Math.floor((hash / 233280) * glyphs.length);
                        if ((hash / 233280) < Math.max(0, Math.min(1, scramble * energy)))
                            glyph = glyphs[pick];
                    }
                    const x = col * cellW, y = row * cellH;
                    const edge = Math.min(x / Math.max(1, width), y / Math.max(1, height), (width - x) / Math.max(1, width), (height - y) / Math.max(1, height));
                    const vignette = Math.max(.15, Math.min(1, edge * 5 + .28));
                    ctx.globalAlpha = .18 + energy * .78 * vignette;
                    ctx.fillStyle = h >= 0 ? rippleColor : energy > .15 ? troughColor : color;
                    ctx.fillText(glyph, x, y);
                }
            }
            ctx.globalAlpha = 1;
        };
        const tick = (time) => {
            frame.current = null;
            if (!visible || paused || reduced.current) {
                draw(time);
                return;
            }
            const elapsed = lastTime ? Math.min(2, (time - lastTime) / 16.67) : 1;
            lastTime = time;
            const waveSpeed = Math.max(.01, Math.min(.65, speed * .24));
            const damp = Math.max(.001, Math.min(.4, damping));
            const visc = Math.max(0, Math.min(.95, viscosity));
            for (let row = 1; row < rows - 1; row++)
                for (let col = 1; col < cols - 1; col++) {
                    const i = row * cols + col;
                    const lap = current[i - 1] + current[i + 1] + current[i - cols] + current[i + cols] - 4 * current[i];
                    const velocity = (previous[i] - current[i]) * (1 - damp * elapsed) + lap * waveSpeed * elapsed;
                    next[i] = current[i] + velocity * (1 - visc * .08);
                }
            const swap = previous;
            previous = current;
            current = next;
            next = swap;
            if (rain > 0 && time - lastRain > 1000 / Math.max(.05, rain)) {
                lastRain = time;
                impulse(Math.random() * width, Math.random() * height, rainStrength, dropRadius);
            }
            draw(time);
            if (!paused && !reduced.current && visible)
                frame.current = requestAnimationFrame(tick);
        };
        const onMotionChange = () => { reduced.current = media.matches; if (reduced.current) {
            if (frame.current !== null)
                cancelAnimationFrame(frame.current);
            frame.current = null;
            draw(performance.now());
        }
        else if (!paused && visible)
            frame.current = requestAnimationFrame(tick); };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !paused && !reduced.current && frame.current === null)
            frame.current = requestAnimationFrame(tick);
        else if (!visible && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
        } });
        const resizeObserver = new ResizeObserver(resize);
        observer.observe(node);
        resizeObserver.observe(node);
        media.addEventListener("change", onMotionChange);
        resize();
        if (!paused && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        return () => { observer.disconnect(); resizeObserver.disconnect(); media.removeEventListener("change", onMotionChange); if (frame.current !== null)
            cancelAnimationFrame(frame.current); };
    }, [backgroundColor, cellH, cellW, chars, color, damping, dropRadius, dropStrength, dpr, fontSize, lineHeight, paused, rain, rainStrength, rippleColor, rowText, scramble, scrambleSpeed, sensitivity, slopeGain, speed, troughColor, viscosity]);
    const point = (event) => { const rect = event.currentTarget.getBoundingClientRect(); return { x: event.clientX - rect.left, y: event.clientY - rect.top }; };
    const pointerDown = (event) => { onPointerDown?.(event); if (!interactive || event.defaultPrevented || event.pointerType === "touch" || reduced.current)
        return; pointerActive.current = true; const p = point(event); lastPoint.current = p; dropRef.current(p.x, p.y, dropStrength * .25, dropRadius); };
    const pointerMove = (event) => { onPointerMove?.(event); if (!interactive || !pointerActive.current || event.defaultPrevented || event.pointerType === "touch" || reduced.current)
        return; const p = point(event); const last = lastPoint.current; if (last) {
        const distance = Math.hypot(p.x - last.x, p.y - last.y);
        if (distance > 2)
            dropRef.current(p.x, p.y, dragStrength, dragRadius);
    } lastPoint.current = p; };
    const pointerUp = (event) => { onPointerUp?.(event); pointerActive.current = false; lastPoint.current = null; };
    const pointerLeave = (event) => { onPointerLeave?.(event); pointerActive.current = false; lastPoint.current = null; };
    const click = (event) => { onClick?.(event); if (!interactive || event.defaultPrevented || reduced.current)
        return; const rect = event.currentTarget.getBoundingClientRect(); dropRef.current(event.clientX - rect.left, event.clientY - rect.top, dropStrength, dropRadius); };
    return _jsxs("div", { ref: root, className: ["velocity-ascii-ripple", paused ? "is-paused" : "", className].filter(Boolean).join(" "), role: "img", "aria-label": `${rowText}, interactive ASCII water ripple`, onPointerDown: pointerDown, onPointerMove: pointerMove, onPointerUp: pointerUp, onPointerCancel: pointerUp, onPointerLeave: pointerLeave, onClick: click, style: { backgroundColor, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, className: "velocity-ascii-ripple__canvas", "aria-hidden": "true" }), _jsx("span", { className: "velocity-ascii-ripple__sr", children: rowText }), _jsx("style", { children: `.velocity-ascii-ripple{position:relative;display:block;width:100%;min-height:240px;overflow:hidden;touch-action:pan-y}.velocity-ascii-ripple__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-ascii-ripple__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(prefers-reduced-motion:reduce){.velocity-ascii-ripple__canvas{animation:none!important}}` })] });
}
