"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-";
/** Form a headline from canvas-sampled grains that fall, scatter, and return home. */
export function GravityLetters({ text = "MADE TO MOVE", colors = ["#f8fafc", "#fb923c"], fontSize = 150, fontWeight = 800, fontFamily = "ui-sans-serif, system-ui, sans-serif", grain = "glyph", charset = DEFAULT_CHARSET, grainSize = 7, grainScale = .9, gravity = 1, cut = true, cutWidth = 12, throwForce = 1, clickToCollapse = true, healDelay = 1800, holdTime = 800, rebuild = "sweep", rebuildDuration = 700, quality = 1, paused = false, grainRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onPointerLeave, onClick, onKeyDown, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null);
    const grains = React.useRef([]), frame = React.useRef(null), last = React.useRef(null);
    const reduced = React.useRef(false), collapsing = React.useRef(false), pausedRef = React.useRef(paused);
    pausedRef.current = paused;
    const rebuildAll = React.useCallback(() => { collapsing.current = false; const now = performance.now(); grains.current.forEach((g, i) => { g.looseAt = now - healDelay - 1 + (rebuild === 'sweep' ? i * .2 : rebuild === 'rise' ? Math.max(0, (canvas.current?.height ?? 0) - g.homeY) * .05 : Math.random() * 20); g.vx = 0; g.vy = 0; }); }, [rebuild]);
    const collapse = React.useCallback((x, y) => { const now = performance.now(), w = canvas.current?.width || 1, h = canvas.current?.height || 1, cx = x ?? w / 2, cy = y ?? h * .35; collapsing.current = true; grains.current.forEach(g => { const dx = g.homeX - cx, dy = g.homeY - cy, d = Math.max(1, Math.hypot(dx, dy)); g.looseAt = now; g.vx += (dx / d) * Math.min(throwForce * 4, 1.5); g.vy += Math.max(.2, throwForce) * ((dy / d) * 1.5 + .25); }); }, [throwForce]);
    React.useImperativeHandle(grainRef, () => ({ collapse: (x, y) => collapse(x, y), rebuild: rebuildAll }), [collapse, rebuildAll]);
    React.useEffect(() => {
        const node = root.current, surface = canvas.current;
        if (!node || !surface)
            return;
        const ctx = surface.getContext('2d');
        if (!ctx)
            return;
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        reduced.current = media.matches;
        const off = document.createElement('canvas'), offCtx = off.getContext('2d', { willReadFrequently: true });
        if (!offCtx)
            return;
        let width = 1, height = 1, visible = true;
        const seedText = () => {
            const bounds = node.getBoundingClientRect();
            width = Math.max(1, bounds.width);
            height = Math.max(220, bounds.height);
            const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1) * Math.max(.25, Math.min(1, quality)));
            surface.width = Math.round(width * dpr);
            surface.height = Math.round(height * dpr);
            surface.style.width = '100%';
            surface.style.height = '100%';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            off.width = Math.round(width);
            off.height = Math.round(height);
            offCtx.clearRect(0, 0, width, height);
            let size = Math.max(20, Math.min(fontSize, height * .72, width / Math.max(4, text.length) * 1.4));
            offCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
            while (offCtx.measureText(text).width > width * .92 && size > 18) {
                size *= .92;
                offCtx.font = `${fontWeight} ${size}px ${fontFamily}`;
            }
            offCtx.textAlign = 'center';
            offCtx.textBaseline = 'middle';
            offCtx.fillStyle = '#fff';
            offCtx.fillText(text, width / 2, height / 2);
            const pixels = offCtx.getImageData(0, 0, off.width, off.height).data, step = Math.max(3, grainSize), next = [];
            for (let y = 0; y < height; y += step)
                for (let x = 0; x < width; x += step) {
                    const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
                    if (pixels[i + 3] > 100 && Math.random() <= Math.max(.12, Math.min(1, quality))) {
                        next.push({ x: x + step / 2, y: y + step / 2, homeX: x + step / 2, homeY: y + step / 2, vx: 0, vy: 0, looseAt: 0, char: charset[Math.floor(Math.random() * charset.length)] || '•', seed: Math.random() });
                    }
                }
            grains.current = next;
        };
        const draw = (time) => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = colors[0];
            ctx.font = `${Math.max(5, grainSize * 1.35)}px ui-monospace,monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (const g of grains.current) {
                if (g.looseAt) {
                    const elapsed = time - g.looseAt;
                    if (collapsing.current && elapsed > holdTime) {
                        const progress = Math.min(1, (elapsed - holdTime) / Math.max(80, rebuildDuration));
                        const ease = 1 - (1 - progress) ** 3;
                        g.x += (g.homeX - g.x) * ease * .11;
                        g.y += (g.homeY - g.y) * ease * .11;
                        g.vx *= .82;
                        g.vy *= .82;
                        if (progress >= 1 && Math.abs(g.x - g.homeX) + Math.abs(g.y - g.homeY) < 1) {
                            g.x = g.homeX;
                            g.y = g.homeY;
                            g.looseAt = 0;
                        }
                    }
                    else if (!collapsing.current && elapsed > healDelay) {
                        const returnFactor = Math.max(.08, Math.min(.5, 16 / Math.max(80, rebuildDuration)));
                        g.x += (g.homeX - g.x) * returnFactor;
                        g.y += (g.homeY - g.y) * returnFactor;
                        g.vx *= .92;
                        g.vy *= .92;
                        if (Math.abs(g.x - g.homeX) + Math.abs(g.y - g.homeY) < 1) {
                            g.x = g.homeX;
                            g.y = g.homeY;
                            g.looseAt = 0;
                        }
                    }
                    else {
                        g.vy += Math.max(.05, gravity) * .045;
                        g.x += g.vx;
                        g.y += g.vy;
                        if (g.y > height - 2) {
                            g.y = height - 2;
                            g.vy *= -.22;
                            g.vx *= .82;
                        }
                    }
                }
                ctx.globalAlpha = g.looseAt ? Math.max(.28, 1 - g.seed * .4) : 1;
                ctx.fillStyle = g.looseAt ? colors[1] : colors[0];
                const size = Math.max(2, grainSize * grainScale);
                if (grain === 'square')
                    ctx.fillRect(g.x - size / 2, g.y - size / 2, size, size);
                else if (grain === 'dot') {
                    ctx.beginPath();
                    ctx.arc(g.x, g.y, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                }
                else
                    ctx.fillText(g.char, g.x, g.y);
            }
            ctx.globalAlpha = 1;
        };
        const tick = (time) => { draw(time); if (!pausedRef.current && !reduced.current && visible)
            frame.current = requestAnimationFrame(tick);
        else
            frame.current = null; };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !pausedRef.current && !reduced.current && frame.current === null)
            frame.current = requestAnimationFrame(tick);
        else if (!visible && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
        } });
        const resize = new ResizeObserver(() => { seedText(); draw(performance.now()); });
        observer.observe(node);
        resize.observe(node);
        seedText();
        draw(performance.now());
        if (!pausedRef.current && !reduced.current)
            frame.current = requestAnimationFrame(tick);
        const mediaChange = () => { reduced.current = media.matches; if (reduced.current && frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
            draw(performance.now());
        }
        else if (!reduced.current && !pausedRef.current && frame.current === null)
            frame.current = requestAnimationFrame(tick); };
        media.addEventListener('change', mediaChange);
        return () => { observer.disconnect(); resize.disconnect(); media.removeEventListener('change', mediaChange); if (frame.current !== null)
            cancelAnimationFrame(frame.current); };
    }, [text, colors, fontSize, fontWeight, fontFamily, grain, charset, grainSize, grainScale, gravity, quality, paused, holdTime, healDelay, rebuildDuration]);
    const point = (e) => { const b = e.currentTarget.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    const down = (e) => { onPointerDown?.(e); if (e.defaultPrevented || !cut || e.pointerType === 'touch' || reduced.current)
        return; const p = point(e); last.current = { ...p, t: performance.now() }; e.currentTarget.setPointerCapture(e.pointerId); };
    const move = (e) => { onPointerMove?.(e); if (!cut || !last.current || e.defaultPrevented)
        return; const p = point(e), now = performance.now(), dx = p.x - last.current.x, dy = p.y - last.current.y, dist = Math.hypot(dx, dy), speed = dist / Math.max(8, now - last.current.t); if (dist > 1)
        for (const g of grains.current) {
            const d = Math.hypot(g.x - p.x, g.y - p.y);
            if (d < cutWidth) {
                g.looseAt = now;
                g.vx += dx * .018 * throwForce * (1 - d / Math.max(1, cutWidth));
                g.vy += dy * .018 * throwForce - speed * .4;
            }
        } last.current = { ...p, t: now }; };
    const up = (e, cancel = false) => { if (cancel)
        onPointerCancel?.(e);
    else
        onPointerUp?.(e); last.current = null; };
    const click = (e) => { onClick?.(e); if (e.defaultPrevented || !clickToCollapse || reduced.current)
        return; if (collapsing.current)
        rebuildAll();
    else {
        const p = point(e);
        collapse(p.x, p.y);
    } };
    const key = (e) => { onKeyDown?.(e); if (!e.defaultPrevented && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        if (collapsing.current)
            rebuildAll();
        else
            collapse();
    } };
    return _jsxs("div", { ref: root, className: ["velocity-gravity-letters", className].filter(Boolean).join(" "), role: "button", tabIndex: 0, "aria-label": `${text}. Press Enter or Space to collapse the grains, then activate again to rebuild them.`, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: e => up(e, true), onPointerLeave: e => { onPointerLeave?.(e); last.current = null; }, onClick: click, onKeyDown: key, style: { ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("span", { className: "velocity-gravity-letters__sr", children: text }), _jsx("style", { children: `.velocity-gravity-letters{position:relative;display:block;width:100%;min-height:240px;overflow:hidden;touch-action:pan-y;cursor:${clickToCollapse ? 'pointer' : 'crosshair'}}.velocity-gravity-letters canvas{position:absolute;inset:0;display:block;width:100%;height:100%}.velocity-gravity-letters__sr{position:absolute;width:1px;height:1px;clip:rect(0,0,0,0);overflow:hidden;white-space:nowrap}.velocity-gravity-letters:focus-visible{outline:2px solid currentColor;outline-offset:4px}@media(prefers-reduced-motion:reduce){.velocity-gravity-letters canvas{animation:none!important}}` })] });
}
