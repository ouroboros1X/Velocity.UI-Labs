"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Draw a slow marbled ink field inside a stippled headline and stir it with pointer input. */
export function StippleType({ text = "Made by hand", colors = ["#3f3f46", "#a1a1aa"], baseColor = "#f4f4f5", bandSize = .5, waviness = 1.2, grain = 0, grainSize = 2, dotSize = 1, current = 1, fontSize = 124, fontWeight = 800, letterSpacing = "-.02em", lineHeight = 1, stirStrength = 1, stirRadius = .5, dropInk = true, dropSize = .5, viscosity = .5, memory = 8000, intro = true, introDuration = 1800, interactive = true, paused = false, quality = 1, stippleRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onPointerLeave, onClick, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null), dots = React.useRef([]), drops = React.useRef([]), frame = React.useRef(null), reduced = React.useRef(false), pointer = React.useRef({ x: -9999, y: -9999, px: -9999, py: -9999, down: false }), introAt = React.useRef(0);
    const drop = (x, y, size = dropSize) => { const w = canvas.current?.clientWidth || 1, h = canvas.current?.clientHeight || 1; drops.current.push({ x: x <= 1 ? x * w : x, y: y <= 1 ? y * h : y, size: Math.max(.05, size), at: performance.now(), seed: Math.random() }); if (drops.current.length > 16)
        drops.current.shift(); };
    const stir = (from, to, duration = 250) => { const steps = Math.max(2, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) * 18)); for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        drop(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, Math.max(.08, duration / 1000 * .2));
    } };
    const replay = () => { introAt.current = performance.now(); drops.current = []; };
    React.useImperativeHandle(stippleRef, () => ({ drop, stir, replay }), [dropSize]);
    React.useEffect(() => {
        const host = root.current, surface = canvas.current;
        if (!host || !surface)
            return;
        const ctx = surface.getContext('2d');
        if (!ctx)
            return;
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        reduced.current = media.matches;
        const off = document.createElement('canvas'), oc = off.getContext('2d', { willReadFrequently: true });
        if (!oc)
            return;
        let width = 1, height = 240, visible = true;
        const build = () => { const rect = host.getBoundingClientRect(); width = Math.max(1, rect.width); height = Math.max(240, rect.height); const dpr = Math.min(2, window.devicePixelRatio || 1) * Math.max(.25, Math.min(1, quality)); surface.width = Math.round(width * dpr); surface.height = Math.round(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); off.width = Math.ceil(width); off.height = Math.ceil(height); oc.clearRect(0, 0, width, height); let size = Math.min(fontSize, height * .68, width / Math.max(4, text.length) * 1.3); const rows = text.split('\n'); const font = () => { oc.font = `${fontWeight} ${size}px ui-sans-serif,system-ui,sans-serif`; oc.letterSpacing = letterSpacing; return Math.max(...rows.map(line => oc.measureText(line).width)); }; let measure = font(); while (measure > width * .92 && size > 14) {
            size *= .94;
            measure = font();
        } oc.textAlign = 'center'; oc.textBaseline = 'middle'; oc.fillStyle = '#fff'; rows.forEach((line, i) => oc.fillText(line, width / 2, height / 2 + (i - (rows.length - 1) / 2) * size * lineHeight)); const pixels = oc.getImageData(0, 0, off.width, off.height).data, step = Math.max(1.5, grainSize / Math.max(.25, quality)), next = []; for (let y = 0; y < height; y += step)
            for (let x = 0; x < width; x += step) {
                const ix = (Math.floor(y) * off.width + Math.floor(x)) * 4;
                if (pixels[ix + 3] > 90)
                    next.push({ x, y, seed: Math.random(), threshold: Math.random() });
            } dots.current = next; introAt.current = intro && !reduced.current ? performance.now() : 0; };
        const draw = (time) => {
            ctx.clearRect(0, 0, width, height);
            const elapsed = introAt.current ? time - introAt.current : Infinity, progress = introAt.current ? Math.min(1, elapsed / Math.max(100, introDuration)) : 1;
            if (progress >= 1)
                introAt.current = 0;
            const phase = reduced.current ? 0 : time * .00018 * Math.max(0, current), life = Math.max(250, memory), radius = Math.max(12, Math.min(width, height) * stirRadius);
            for (const p of dots.current) {
                const px = p.x - pointer.current.x, py = p.y - pointer.current.y, dist = Math.hypot(px, py), near = interactive && dist < radius ? Math.max(0, 1 - dist / radius) : 0;
                let swirl = Math.sin(p.x * .012 / Math.max(.08, bandSize) + Math.sin(p.y * .009 * waviness + phase) * waviness + phase + p.seed * 6) * .5 + .5;
                if (near > 0)
                    swirl = (swirl + near * stirStrength * .45) % 1;
                let dropForce = 0;
                for (const d of drops.current) {
                    const age = (time - d.at) / (life * (1 + Math.max(0, viscosity)));
                    if (age < 0 || age > 1)
                        continue;
                    const reach = d.size * fontSize * (.35 + age * 2), dd = Math.hypot(p.x - d.x, p.y - d.y), ring = Math.abs(dd - reach);
                    if (ring < radius * .35) {
                        const energy = (1 - age) * (1 - ring / (radius * .35));
                        dropForce = Math.max(dropForce, energy);
                        swirl = (swirl + energy * .55 + d.seed * .1) % 1;
                    }
                }
                const grainChance = Math.max(0, Math.min(1, grain + near * .8 + dropForce));
                if (introAt.current && p.x > width * progress)
                    continue;
                if (p.threshold < grainChance && near < .02 && dropForce < .02)
                    continue;
                const band = Math.abs(swirl - .5) * 2, thread = band > Math.max(.05, 1 - bandSize * .5), color = thread ? colors[1] : colors[0];
                ctx.globalAlpha = Math.max(.15, 1 - near * .25 - dropForce * .2);
                ctx.fillStyle = dropForce > .25 ? colors[(p.seed > .5 ? 1 : 0)] : color;
                const size = Math.max(.5, dotSize * (near > 0 ? 1 + near : 1));
                ctx.fillRect(p.x + (pointer.current.down ? near * (pointer.current.x - pointer.current.px) * .15 : 0), p.y + (pointer.current.down ? near * (pointer.current.y - pointer.current.py) * .15 : 0), size, size);
            }
            ctx.globalAlpha = 1;
            drops.current = drops.current.filter(d => time - d.at < life);
        };
        const tick = (time) => { draw(time); if (visible && !paused && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        else
            frame.current = null; };
        const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !paused && !reduced.current && frame.current === null)
            frame.current = requestAnimationFrame(tick);
        else if (!visible && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
        } }), resize = new ResizeObserver(() => { build(); draw(performance.now()); });
        observer.observe(host);
        resize.observe(host);
        build();
        draw(performance.now());
        if (!paused && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        const motion = () => { reduced.current = media.matches; if (reduced.current && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
            drops.current = [];
            draw(performance.now());
        }
        else if (!reduced.current && visible && !paused && frame.current === null)
            frame.current = requestAnimationFrame(tick); };
        media.addEventListener('change', motion);
        return () => { observer.disconnect(); resize.disconnect(); media.removeEventListener('change', motion); if (frame.current !== null)
            cancelAnimationFrame(frame.current); };
    }, [text, colors, baseColor, bandSize, waviness, grain, grainSize, dotSize, current, fontSize, fontWeight, letterSpacing, lineHeight, stirStrength, stirRadius, dropSize, viscosity, memory, intro, introDuration, interactive, paused, quality]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === 'touch')
        return; const r = e.currentTarget.getBoundingClientRect(), p = pointer.current; p.px = p.x; p.py = p.y; p.x = e.clientX - r.left; p.y = e.clientY - r.top; };
    const down = (e) => { onPointerDown?.(e); if (e.pointerType === 'touch' || !interactive || reduced.current)
        return; pointer.current.down = true; const r = e.currentTarget.getBoundingClientRect(); pointer.current.px = pointer.current.x = e.clientX - r.left; pointer.current.py = pointer.current.y = e.clientY - r.top; };
    const up = (e, cancel = false) => { if (cancel)
        onPointerCancel?.(e);
    else
        onPointerUp?.(e); pointer.current.down = false; };
    const leave = (e) => { onPointerLeave?.(e); pointer.current.down = false; pointer.current.x = pointer.current.y = -9999; };
    const click = (e) => { onClick?.(e); if (dropInk && interactive && !reduced.current) {
        const r = e.currentTarget.getBoundingClientRect();
        drop(e.clientX - r.left, e.clientY - r.top);
    } };
    return _jsxs("div", { ref: root, className: ["velocity-stipple-type", className].filter(Boolean).join(" "), role: "img", "aria-label": text, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: e => up(e, true), onPointerLeave: leave, onClick: click, style: { backgroundColor: baseColor, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("span", { className: "velocity-stipple-type__selectable", children: text }), _jsx("style", { children: `.velocity-stipple-type{position:relative;display:block;width:100%;min-height:240px;overflow:hidden;touch-action:pan-y}.velocity-stipple-type canvas{position:absolute;inset:0;display:block;width:100%;height:100%}.velocity-stipple-type__selectable{position:absolute;inset:0;display:grid;place-items:center;color:transparent;opacity:.001;user-select:text;white-space:pre-wrap}.velocity-stipple-type:focus-visible{outline:2px solid currentColor;outline-offset:4px}@media(prefers-reduced-motion:reduce){.velocity-stipple-type canvas{animation:none!important}}` })] });
}
