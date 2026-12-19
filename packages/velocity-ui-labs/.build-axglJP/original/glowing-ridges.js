"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Original, layered iridescent ridge field inspired by folded silk and mineral film. */
export function GlowingRidges({ colorA = "#ff6a2a", colorB = "#22d3ee", colorC = "#c026d3", backgroundColor = "transparent", blend = "add", theme = "auto", layers = 12, detail = 5, turbulence = .6, zoom = 1.1, shiftX = .45, shiftY = .5, ridgeFrequency = 1, ridgePhase = 2, density = 11, flowSpeed = .05, churnSpeed = .45, swirl = 16, sharpness = 1, exposure = .25, gain = 2, colorCycle = .4, rotation = 0, grain = .18, opacity = .75, cursorInteraction = true, cursorIridescence = .44, dpr = 2, paused = false, width = "100%", height = "100%", className, style, children, onPointerMove, onPointerLeave, ...props }) {
    const host = React.useRef(null), canvas = React.useRef(null);
    const pointer = React.useRef({ x: .5, y: .5, active: false, down: false });
    React.useEffect(() => {
        const root = host.current, surface = canvas.current, ctx = surface?.getContext("2d", { alpha: true });
        if (!root || !surface || !ctx)
            return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true, frame = 0, last = 0, time = 0, w = 1, h = 1, ratio = 1;
        const isLight = theme === "light" || (theme === "auto" && window.matchMedia("(prefers-color-scheme: light)").matches);
        const colors = [colorA, colorB, colorC];
        const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
        const resize = () => {
            const rect = root.getBoundingClientRect();
            w = Math.max(1, rect.width);
            h = Math.max(1, rect.height);
            ratio = clamp(Math.min(window.devicePixelRatio || 1, dpr), 1, 3);
            surface.width = Math.round(w * ratio);
            surface.height = Math.round(h * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw(time);
        };
        const draw = (t) => {
            ctx.clearRect(0, 0, w, h);
            if (backgroundColor !== "transparent") {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, w, h);
            }
            const cx = w * clamp(shiftX, -.5, 1.5), cy = h * clamp(shiftY, -.5, 1.5), ptr = pointer.current;
            const px = ptr.x * w, py = ptr.y * h, reach = Math.max(w, h) * .52;
            const influence = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.hypot(px - cx, py - cy) / reach) : 0;
            const phase = t * flowSpeed * .001, turns = Math.max(2, swirl), count = Math.round(clamp(layers, 1, 15));
            ctx.save();
            ctx.globalCompositeOperation = (blend === "ink" || (blend === "add" && isLight)) ? "multiply" : "screen";
            ctx.translate(w / 2, h / 2);
            ctx.rotate(rotation * Math.PI / 180);
            ctx.translate(-w / 2, -h / 2);
            const sx = Math.max(.15, zoom), sy = sx * Math.max(.25, h / Math.max(1, w));
            ctx.translate(cx, cy);
            ctx.scale(sx, sy);
            ctx.translate(-cx, -cy);
            for (let layer = 0; layer < count; layer++) {
                const hue = (layer * colorCycle + phase * churnSpeed) % 1;
                const colorIndex = Math.floor(Math.abs(hue) * 3) % 3, c1 = colors[colorIndex], c2 = colors[(colorIndex + 1) % 3];
                const samples = Math.round(clamp(detail, 1, 10) * 35), baseR = Math.max(w, h) * (.08 + layer * .032) / Math.max(.1, ridgeFrequency);
                const flow = phase * (1 + layer * .025), offset = layer * .22 + ridgePhase;
                ctx.beginPath();
                for (let i = 0; i <= samples; i++) {
                    const a = i / samples * Math.PI * 2;
                    const wobble = (Math.sin(a * turns + flow + offset) * turbulence + Math.sin(a * turns * .47 - flow * .7) * turbulence * .45) * Math.min(w, h) * .035;
                    const iridescence = influence * cursorIridescence * Math.sin(a * turns * .5 + flow);
                    const r = Math.max(1, baseR + wobble + iridescence + (ptr.down && cursorInteraction ? Math.sin(a * 4 + flow) * 8 : 0));
                    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .58;
                    if (i === 0)
                        ctx.moveTo(x, y);
                    else
                        ctx.lineTo(x, y);
                }
                ctx.closePath();
                const alpha = clamp(opacity * (.18 + .06 * gain) * (1 + influence * cursorIridescence * .5), 0, 1);
                ctx.globalAlpha = alpha;
                ctx.lineWidth = clamp((2.5 + sharpness * 2) * (1 - layer / (count * 1.4)), .45, 5);
                ctx.strokeStyle = c1;
                ctx.shadowColor = c2;
                ctx.shadowBlur = 5 + exposure * 9;
                ctx.stroke();
                ctx.globalAlpha = alpha * .42;
                ctx.lineWidth *= 2.4;
                ctx.strokeStyle = c2;
                ctx.stroke();
            }
            ctx.restore();
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = "source-over";
            const grainAmount = clamp(grain, 0, 1), points = Math.round(w * h * grainAmount * .00012);
            if (points) {
                ctx.fillStyle = isLight ? "#23152b" : "#fff";
                ctx.globalAlpha = Math.min(.12, grainAmount * .12);
                for (let i = 0; i < points; i++)
                    ctx.fillRect((i * 7919 + Math.floor(t * .07) * 17) % w, (i * 3571 + Math.floor(t * .07) * 31) % h, 1, 1);
                ctx.globalAlpha = 1;
            }
        };
        const tick = (now) => { if (last)
            time += Math.min(48, now - last); last = now; draw(time); frame = visible && !paused && !motion.matches ? requestAnimationFrame(tick) : 0; };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !paused && !motion.matches && !frame)
            frame = requestAnimationFrame(tick);
        else if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } });
        const ro = new ResizeObserver(resize);
        observer.observe(root);
        ro.observe(root);
        resize();
        if (!paused && !motion.matches)
            frame = requestAnimationFrame(tick);
        const onMotion = () => { if (motion.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw(time);
        }
        else if (!motion.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        motion.addEventListener("change", onMotion);
        return () => { observer.disconnect(); ro.disconnect(); motion.removeEventListener("change", onMotion); if (frame)
            cancelAnimationFrame(frame); };
    }, [colorA, colorB, colorC, backgroundColor, blend, theme, layers, detail, turbulence, zoom, shiftX, shiftY, ridgeFrequency, ridgePhase, density, flowSpeed, churnSpeed, swirl, sharpness, exposure, gain, colorCycle, rotation, grain, opacity, cursorInteraction, cursorIridescence, dpr, paused]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === "touch")
        return; const r = e.currentTarget.getBoundingClientRect(); pointer.current = { ...pointer.current, x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true }; };
    const leave = (e) => { onPointerLeave?.(e); pointer.current.active = false; pointer.current.down = false; };
    return _jsxs("div", { ref: host, className: ["velocity-glowing-ridges", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: leave, onPointerDown: () => { pointer.current.down = true; }, onPointerUp: () => { pointer.current.down = false; }, style: { width, height, opacity, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("div", { className: "velocity-glowing-ridges__content", children: children }), _jsx("style", { children: `.velocity-glowing-ridges{position:relative;display:block;min-height:240px;overflow:hidden;isolation:isolate;touch-action:pan-y}.velocity-glowing-ridges>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-glowing-ridges__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-glowing-ridges__content>*{pointer-events:auto}` })] });
}
