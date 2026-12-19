"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Render live text as spring-returning particles pushed by pointer movement. */
export function ParticleText({ text = "brilliant.", colors = ["#00d98b", "#31a5ff", "#ff48aa", "#9c6bff"], colorMode = "gradient", fontSize = 160, fontFamily = "ui-sans-serif,system-ui,sans-serif", fontWeight = 800, letterSpacing = "-.02em", lineHeight = 1.05, align = "center", particleSize = 2, particleGap = 4, shape = "square", mouseRadius = 150, mouseStrength = 5, stir = 1, clickBurst = true, sparkle = .6, friction = .75, ease = .05, intro = true, backgroundColor = "transparent", interactive = true, className, style, onPointerMove, onPointerLeave, onClick, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null), points = React.useRef([]), pointer = React.useRef({ x: -9999, y: -9999, vx: 0, vy: 0 }), frame = React.useRef(null), reduced = React.useRef(false);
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
        let w = 1, h = 300, visible = true;
        const build = () => {
            const rect = host.getBoundingClientRect();
            w = Math.max(1, rect.width);
            h = Math.max(300, rect.height);
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            surface.width = Math.round(w * dpr);
            surface.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            off.width = Math.ceil(w);
            off.height = Math.ceil(h);
            oc.clearRect(0, 0, w, h);
            const rows = text.split(/\n|\|/), requested = typeof fontSize === 'number' ? fontSize : parseFloat(fontSize) || 160;
            let size = Math.min(requested, h * .65);
            const measure = () => { oc.font = `${fontWeight} ${size}px ${fontFamily}`; oc.letterSpacing = letterSpacing; return Math.max(...rows.map(row => oc.measureText(row).width)); };
            let textWidth = measure();
            while (textWidth > w * .9 && size > 12) {
                size *= .94;
                textWidth = measure();
            }
            oc.textAlign = align;
            oc.textBaseline = 'middle';
            oc.fillStyle = '#fff';
            const x = align === 'left' ? w * .05 : align === 'right' ? w * .95 : w / 2, blockHeight = size * lineHeight, startY = h / 2 - (rows.length - 1) * blockHeight / 2;
            rows.forEach((row, i) => oc.fillText(row, x, startY + i * blockHeight));
            const data = oc.getImageData(0, 0, off.width, off.height).data, step = Math.max(2, particleGap), palette = colors.length ? colors : ['#fff'];
            const next = [];
            for (let y = 0; y < h; y += step)
                for (let x0 = 0; x0 < w; x0 += step) {
                    const index = (Math.floor(y) * off.width + Math.floor(x0)) * 4;
                    if (data[index + 3] < 100)
                        continue;
                    const seed = Math.random(), color = colorMode === 'random' ? palette[Math.floor(seed * palette.length)] : palette[Math.floor(Math.max(0, Math.min(palette.length - 1, x0 / w * palette.length)))];
                    next.push({ x: x0, y, homeX: x0, homeY: y, vx: intro && !reduced.current ? (Math.random() - .5) * w * .45 : 0, vy: intro && !reduced.current ? (Math.random() - .5) * h * .45 : 0, color, seed });
                }
            points.current = next;
        };
        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            if (backgroundColor !== 'transparent') {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, w, h);
            }
            const damp = Math.max(0, Math.min(.99, friction)), spring = Math.max(.005, Math.min(.3, ease)), radius = Math.max(1, mouseRadius);
            for (const p of points.current) {
                const dx = p.x - pointer.current.x, dy = p.y - pointer.current.y, dist = Math.hypot(dx, dy);
                if (interactive && !reduced.current && dist < radius) {
                    const force = (1 - dist / radius) ** 2 * mouseStrength;
                    p.vx += (dx / Math.max(1, dist)) * force + pointer.current.vx * stir * .025;
                    p.vy += (dy / Math.max(1, dist)) * force + pointer.current.vy * stir * .025;
                }
                p.vx += (p.homeX - p.x) * spring;
                p.vy += (p.homeY - p.y) * spring;
                p.vx *= damp;
                p.vy *= damp;
                p.x += p.vx;
                p.y += p.vy;
                const moving = Math.min(1, Math.hypot(p.vx, p.vy) * .025), bright = 1 + moving * sparkle * .8;
                ctx.globalAlpha = Math.max(.25, 1 - p.seed * .12);
                ctx.fillStyle = p.color;
                ctx.filter = `brightness(${bright})`;
                const size = Math.max(.5, particleSize);
                if (shape === 'circle') {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                else
                    ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
            }
            ctx.filter = 'none';
            ctx.globalAlpha = 1;
        };
        const tick = () => { draw(); if (visible && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        else
            frame.current = null; };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !reduced.current && frame.current === null)
            frame.current = requestAnimationFrame(tick);
        else if (!visible && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
        } });
        const resize = new ResizeObserver(() => { build(); draw(); });
        observer.observe(host);
        resize.observe(host);
        build();
        draw();
        if (!reduced.current)
            frame.current = requestAnimationFrame(tick);
        const motion = () => { reduced.current = media.matches; if (reduced.current && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
            points.current.forEach(p => { p.x = p.homeX; p.y = p.homeY; p.vx = p.vy = 0; });
            draw();
        }
        else if (!reduced.current && visible && frame.current === null)
            frame.current = requestAnimationFrame(tick); };
        media.addEventListener('change', motion);
        return () => { observer.disconnect(); resize.disconnect(); media.removeEventListener('change', motion); if (frame.current !== null)
            cancelAnimationFrame(frame.current); };
    }, [text, colors, colorMode, fontSize, fontFamily, fontWeight, letterSpacing, lineHeight, align, particleSize, particleGap, shape, mouseRadius, mouseStrength, stir, sparkle, friction, ease, intro, backgroundColor, interactive]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === 'touch')
        return; const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, prev = pointer.current; pointer.current = { x, y, vx: x - prev.x, vy: y - prev.y }; };
    const leave = (e) => { onPointerLeave?.(e); pointer.current = { ...pointer.current, x: -9999, y: -9999, vx: 0, vy: 0 }; };
    const click = (e) => { onClick?.(e); if (!interactive || !clickBurst || reduced.current)
        return; const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; for (const p of points.current) {
        const dx = p.x - x, dy = p.y - y, d = Math.max(1, Math.hypot(dx, dy)), power = Math.max(0, 1 - d / Math.max(30, mouseRadius)) * mouseStrength * 1.6;
        p.vx += dx / d * power;
        p.vy += dy / d * power;
    } };
    const accessible = text.replaceAll('|', ' ').replaceAll('\n', ' ');
    return _jsxs("div", { ref: root, className: ["velocity-particle-text", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: leave, onClick: click, style: { backgroundColor, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("span", { className: "velocity-particle-text__selectable", "aria-hidden": "true", children: accessible }), _jsx("span", { className: "velocity-particle-text__sr", children: accessible }), _jsx("style", { children: `.velocity-particle-text{position:relative;display:block;width:100%;min-height:300px;overflow:hidden;touch-action:pan-y}.velocity-particle-text canvas{position:absolute;inset:0;display:block;width:100%;height:100%}.velocity-particle-text__selectable{position:absolute;inset:0;display:flex;align-items:center;justify-content:${align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center'};padding:1rem;color:transparent;user-select:text;white-space:pre-wrap;opacity:.001}.velocity-particle-text__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}@media(prefers-reduced-motion:reduce){.velocity-particle-text canvas{animation:none!important}}` })] });
}
