"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Build a glassy headline from small facets that crack, burst, and reassemble. */
export function ShatterType({ text = "Shatter", colors = ["currentColor", "currentColor"], accentColor = "#fb923c", fontSize = 0, fontWeight = 750, shardSize = .1, irregularity = .55, crack = .6, crackRadius = .5, heal = 900, shatter = true, shatterRadius = .55, force = 1, spin = 1, gravity = 0, reassemble = 1100, stiffness = .55, glint = .8, intro = "assemble", introDuration = 1600, autoplay = false, autoplayInterval = 4000, interactive = true, paused = false, quality = 1, shardRef, className, style, onPointerMove, onPointerLeave, onClick, onKeyDown, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null), shards = React.useRef([]), frame = React.useRef(null), burstAt = React.useRef(0), reduced = React.useRef(false), pointer = React.useRef({ x: -9999, y: -9999 }), introAt = React.useRef(0);
    const assemble = React.useCallback(() => { burstAt.current = 0; for (const p of shards.current) {
        p.vx = p.vy = p.vr = 0;
        p.offsetX = p.offsetY = p.rotation = 0;
    } }, []);
    const shatterAt = React.useCallback((x, y) => { const surface = canvas.current; if (!surface)
        return; const cx = x ?? surface.clientWidth / 2, cy = y ?? surface.clientHeight / 2, now = performance.now(), radius = Math.max(20, Math.min(surface.clientWidth, surface.clientHeight) * shatterRadius); burstAt.current = now; introAt.current = 0; for (const p of shards.current) {
        p.offsetX = p.offsetY = 0;
        const dx = p.cx - cx, dy = p.cy - cy, d = Math.max(1, Math.hypot(dx, dy)), influence = Math.max(0, 1 - d / radius);
        if (!influence)
            continue;
        p.vx += (dx / d) * (force * 3 + influence * 3);
        p.vy += (dy / d) * (force * 3 + influence * 3);
        p.vr += (p.seed - .5) * spin * .16;
        p.crack = 1;
    } }, [force, shatterRadius, spin]);
    React.useImperativeHandle(shardRef, () => ({ shatter: shatterAt, assemble }), [shatterAt, assemble]);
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
        let width = 1, height = 240, visible = true, lastAuto = 0, frontColors = [colors[0], colors[1]];
        const build = () => { const rect = host.getBoundingClientRect(); width = Math.max(1, rect.width); height = Math.max(240, rect.height); const dpr = Math.min(2, window.devicePixelRatio || 1) * Math.max(.5, Math.min(1, quality)); surface.width = Math.round(width * dpr); surface.height = Math.round(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); off.width = Math.ceil(width); off.height = Math.ceil(height); oc.clearRect(0, 0, width, height); let size = fontSize || Math.min(190, height * .72, width / Math.max(4, text.length) * 1.3); const rows = text.split('\n'); const setFont = () => { oc.font = `${fontWeight} ${size}px ui-sans-serif,system-ui,sans-serif`; return Math.max(...rows.map(line => oc.measureText(line).width)); }; let measured = setFont(); while (measured > width * .9 && size > 12) {
            size *= .94;
            measured = setFont();
        } oc.textAlign = 'center'; oc.textBaseline = 'middle'; oc.fillStyle = '#fff'; rows.forEach((line, i) => oc.fillText(line, width / 2, height / 2 + (i - (rows.length - 1) / 2) * size * 1.05)); frontColors = colors.map(c => c === 'currentColor' ? getComputedStyle(host).color : c); const data = oc.getImageData(0, 0, off.width, off.height).data, step = Math.max(5, size * Math.max(.035, shardSize)), next = []; for (let y = 0; y < height; y += step)
            for (let x = 0; x < width; x += step) {
                const ix = (Math.floor(y) * off.width + Math.floor(x)) * 4;
                if (data[ix + 3] < 80)
                    continue;
                const seed = Math.random(), jitter = (Math.random() - .5) * step * irregularity;
                next.push({ cx: x + step / 2 + jitter, cy: y + step / 2, size: step * (.8 + Math.random() * .4), angle: seed * Math.PI * 2, offsetX: intro === 'assemble' && !reduced.current ? (Math.random() - .5) * width * .45 : 0, offsetY: intro === 'drop' && !reduced.current ? -height * .55 : 0, rotation: 0, vx: 0, vy: 0, vr: 0, crack: 0, seed });
            } shards.current = next; introAt.current = intro !== 'none' && !reduced.current ? performance.now() : 0; };
        const draw = (time) => {
            ctx.clearRect(0, 0, width, height);
            const introProgress = introAt.current ? Math.min(1, (time - introAt.current) / Math.max(80, introDuration)) : 1;
            if (introAt.current && introProgress >= 1) {
                introAt.current = 0;
                for (const part of shards.current) {
                    part.offsetX = part.offsetY = 0;
                }
            }
            ;
            const since = burstAt.current ? time - burstAt.current : Infinity;
            for (const p of shards.current) {
                if (burstAt.current && since > reassemble) {
                    p.offsetX += (0 - p.offsetX) * Math.max(.05, Math.min(.45, stiffness * .13));
                    p.offsetY += (0 - p.offsetY) * Math.max(.05, Math.min(.45, stiffness * .13));
                    p.rotation += (0 - p.rotation) * Math.max(.05, Math.min(.45, stiffness * .13));
                    p.vx *= .9;
                    p.vy *= .9;
                    p.vr *= .9;
                    if (Math.abs(p.offsetX) + Math.abs(p.offsetY) + Math.abs(p.rotation) < .6) {
                        p.offsetX = p.offsetY = p.rotation = 0;
                        p.crack = 0;
                        if (shards.current.every(q => q.offsetX === 0 && q.offsetY === 0))
                            burstAt.current = 0;
                    }
                }
                else if (burstAt.current && since > 0) {
                    p.vy += gravity * .018;
                    p.offsetX += p.vx;
                    p.offsetY += p.vy;
                    p.rotation += p.vr;
                    p.vx *= .985;
                    p.vy *= .985;
                    p.vr *= .985;
                }
                const dx = p.cx - pointer.current.x, dy = p.cy - pointer.current.y, near = Math.max(0, 1 - Math.hypot(dx, dy) / (Math.max(24, (fontSize || height * .65) * crackRadius)));
                if (interactive && !reduced.current && near > 0)
                    p.crack = Math.max(p.crack, near * crack);
                else
                    p.crack *= Math.max(.75, 1 - 16 / Math.max(80, heal));
                const half = p.size / 2, c = Math.cos(p.angle + p.rotation), s = Math.sin(p.angle + p.rotation), x = p.cx + p.offsetX * (introAt.current ? 1 - introProgress : 1), y = p.cy + p.offsetY * (introAt.current ? 1 - introProgress : 1);
                const pts = [[-half, -half], [half, -half], [half, half], [-half, half]].map(([a, b]) => [x + a * c - b * s, y + a * s + b * c]);
                const back = Boolean(Math.abs(p.rotation) > .12 || Math.abs(p.offsetY) > 1);
                ctx.beginPath();
                ctx.moveTo(pts[0][0], pts[0][1]);
                for (let i = 1; i < pts.length; i++)
                    ctx.lineTo(pts[i][0], pts[i][1]);
                ctx.closePath();
                ctx.fillStyle = back ? accentColor : frontColors[Math.min(1, Math.floor(p.cx / Math.max(1, width) * 2))];
                ctx.globalAlpha = (introAt.current ? introProgress : 1) * Math.max(.25, 1 - Math.abs(p.rotation) * .3);
                ctx.fill();
                ctx.strokeStyle = `rgba(255,255,255,${Math.min(.5, p.crack * .32 + Math.abs(p.rotation) * glint * .12)})`;
                ctx.lineWidth = .5;
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
            if (autoplay && visible && !paused && !reduced.current && time - lastAuto > autoplayInterval) {
                lastAuto = time;
                shatterAt(Math.random() * width, Math.random() * height);
            }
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
        } });
        const resize = new ResizeObserver(() => { build(); draw(performance.now()); });
        observer.observe(host);
        resize.observe(host);
        build();
        draw(performance.now());
        if (!paused && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        const motion = () => { reduced.current = media.matches; if (reduced.current && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
            assemble();
            draw(performance.now());
        }
        else if (!reduced.current && visible && !paused && frame.current === null)
            frame.current = requestAnimationFrame(tick); };
        media.addEventListener('change', motion);
        return () => { observer.disconnect(); resize.disconnect(); media.removeEventListener('change', motion); if (frame.current !== null)
            cancelAnimationFrame(frame.current); };
    }, [text, colors, accentColor, fontSize, fontWeight, shardSize, irregularity, crack, crackRadius, intro, introDuration, gravity, reassemble, stiffness, glint, autoplay, autoplayInterval, interactive, paused, quality, heal, assemble, shatterAt]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === 'touch')
        return; const b = e.currentTarget.getBoundingClientRect(); pointer.current = { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const leave = (e) => { onPointerLeave?.(e); pointer.current = { x: -9999, y: -9999 }; };
    const click = (e) => { onClick?.(e); if (!e.defaultPrevented && shatter && interactive && !paused && !reduced.current) {
        const b = e.currentTarget.getBoundingClientRect();
        shatterAt(e.clientX - b.left, e.clientY - b.top);
    } };
    const key = (e) => { onKeyDown?.(e); if (!e.defaultPrevented && !paused && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        if (burstAt.current)
            assemble();
        else
            shatterAt();
    } };
    return _jsxs("div", { ref: root, className: ["velocity-shatter-type", className].filter(Boolean).join(" "), role: "button", tabIndex: 0, "aria-label": `${text}. Activate to shatter and reassemble the headline.`, onPointerMove: move, onPointerLeave: leave, onClick: click, onKeyDown: key, style: { ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("span", { className: "velocity-shatter-type__sr", children: text }), _jsx("style", { children: `.velocity-shatter-type{position:relative;display:block;width:100%;min-height:240px;overflow:hidden;touch-action:pan-y;cursor:${shatter ? 'pointer' : 'default'}}.velocity-shatter-type canvas{position:absolute;inset:0;display:block;width:100%;height:100%}.velocity-shatter-type__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:pre}.velocity-shatter-type:focus-visible{outline:2px solid currentColor;outline-offset:4px}@media(prefers-reduced-motion:reduce){.velocity-shatter-type canvas{animation:none!important}}` })] });
}
