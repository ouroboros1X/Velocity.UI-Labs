"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A radial wave field with prismatic fringes, procedural distortion and pointer lensing. */
export function ChromaWaves({ mode = "waves", loopColors = ["#5227ff", "#ff9ffc"], centerX = .5, centerY = .5, ringCount = 7, ringWidth = .85, glow: loopGlow = 1, interference = .3, depth = .6, intensity = .5, hoverStrength = 1, pulseStrength = 1, intro = true, color, glowColor, backgroundColor = "transparent", speed = .5, waveFrequency = .2, waveAmplitude = .3, distortion = 1.5, chromaShift = .25, noiseLevel = .1, flatness = 1, opacity = 1, theme = "auto", cursorInteraction = true, cursorStrength = 1, cursorRadius = 200, paused = false, quality = "high", adaptiveQuality = true, dpr = 2, width = "100%", height = "100%", className, style, children, onPointerMove, onPointerLeave, onPointerDown, onPointerUp, ...props }) {
    const host = React.useRef(null), canvas = React.useRef(null);
    const pointer = React.useRef({ x: 0, y: 0, active: false, down: false });
    const pulses = React.useRef([]);
    const animationTime = React.useRef(0);
    const redraw = React.useRef(null);
    React.useEffect(() => {
        const root = host.current, surface = canvas.current, ctx = surface?.getContext("2d");
        if (!root || !surface || !ctx)
            return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true, frame = 0, last = 0, elapsed = motion.matches ? 1100 : 0, w = 1, h = 1, scale = quality === "low" ? .5 : quality === "medium" ? .75 : 1, ratio = 1, fpsWindow = 0, frames = 0;
        const light = theme === "light" || (theme === "auto" && window.matchMedia("(prefers-color-scheme: light)").matches);
        const main = color ?? (light ? "#ffffff" : "#f3edff"), glow = glowColor ?? (light ? "#9d7cff" : "#7c4dff"), bg = backgroundColor === "theme" ? (light ? "#ddd5f6" : "#151023") : backgroundColor;
        const resize = () => { const r = root.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); ratio = Math.min(3, window.devicePixelRatio || 1, dpr) * scale; surface.width = Math.round(w * ratio); surface.height = Math.round(h * ratio); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); draw(elapsed); };
        const draw = (time) => {
            animationTime.current = time;
            ctx.clearRect(0, 0, w, h);
            if (bg !== "transparent") {
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, w, h);
            }
            if (mode === "loops") {
                const cx = w * Math.max(0, Math.min(1, centerX)), cy = h * Math.max(0, Math.min(1, centerY)), maxR = Math.max(1, Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy))), count = Math.max(2, Math.min(24, Math.round(ringCount))), gap = maxR / count, hover = pointer.current.active && cursorInteraction ? Math.max(0, hoverStrength) : 0, phase = (time * .001 * Math.max(0, speed) * (1 + hover * .35)) % 1, settle = intro ? Math.min(1, Math.max(0, time / 850)) : 1, ptr = pointer.current;
                ctx.save();
                ctx.globalCompositeOperation = light ? "multiply" : "screen";
                ctx.lineCap = "round";
                for (let i = 0; i < count; i++) {
                    const outward = ((i / count + phase) % 1) * maxR * settle, radius = Math.max(0, outward), edge = Math.max(0, 1 - radius / maxR), edgeFactor = 1 - Math.max(0, Math.min(.95, depth)) * (1 - edge), alpha = Math.max(0, Math.min(1, opacity * intensity * edgeFactor * (.4 + .6 * edge) * (1 + hover * .2))), width = Math.max(.65, gap * Math.max(.06, Math.min(1.4, ringWidth)) * (.48 + .52 * edgeFactor));
                    if (radius < 1)
                        continue;
                    const grad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy);
                    grad.addColorStop(0, loopColors[0]);
                    grad.addColorStop(.5, loopColors[1]);
                    grad.addColorStop(1, loopColors[0]);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = width;
                    ctx.globalAlpha = alpha;
                    ctx.shadowColor = loopColors[i % 2];
                    ctx.shadowBlur = Math.max(0, loopGlow) * Math.min(30, gap * .28);
                    ctx.beginPath();
                    const steps = 128;
                    for (let j = 0; j <= steps; j++) {
                        const a = j / steps * Math.PI * 2, warp = Math.sin(a * 5 - time * .001 * speed + i * .55) * Math.max(0, interference) * Math.min(8, gap * .04), r = radius + warp, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
                        if (j === 0)
                            ctx.moveTo(x, y);
                        else
                            ctx.lineTo(x, y);
                    }
                    ctx.closePath();
                    ctx.stroke();
                }
                ctx.shadowBlur = 0;
                const now = time;
                const active = pulses.current.filter(start => now - start < 1300);
                pulses.current = active;
                for (const start of active) {
                    const age = Math.max(0, now - start), progress = Math.min(1, age / 1300), radius = progress * maxR, alpha = (1 - progress) * Math.max(0, Math.min(2, pulseStrength)) * Math.max(.08, intensity);
                    ctx.beginPath();
                    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                    ctx.globalAlpha = alpha;
                    ctx.strokeStyle = progress < .5 ? loopColors[0] : loopColors[1];
                    ctx.lineWidth = Math.max(1, gap * .12 * (1 - progress * .7));
                    ctx.stroke();
                }
                ctx.restore();
                return;
            }
            const cx = w * .5, cy = h * .5, base = Math.min(w, h) * .1, freq = Math.max(.1, Math.min(10, waveFrequency)), amp = Math.max(.1, Math.min(5, waveAmplitude)), bands = Math.max(6, Math.min(36, Math.ceil(freq * 18))), ptr = pointer.current;
            const influence = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.hypot(ptr.x - cx, ptr.y - cy) / Math.max(20, cursorRadius)) : 0;
            const strength = cursorStrength * (ptr.down ? 1.3 : 1), phase = time * .001 * speed;
            const path = (ring, offset) => { ctx.beginPath(); const points = 96; for (let i = 0; i <= points; i++) {
                const a = i / points * Math.PI * 2;
                const ripple = Math.sin(ring * freq * .48 - phase * 1.3 + Math.sin(a * 3 + phase) * distortion) * base * amp;
                const lens = influence * strength * Math.exp(-Math.hypot(cx + Math.cos(a) * (base * ring) - ptr.x, cy + Math.sin(a) * (base * ring) - ptr.y) / Math.max(1, cursorRadius)) * (base * .42);
                const wobble = Math.sin(a * 7 + phase * 1.5 + ring) * distortion * base * .025;
                const radius = base * (ring + 1) + ripple + wobble + lens;
                const x = cx + Math.cos(a) * radius + Math.cos(a) * offset, y = cy + Math.sin(a) * radius + Math.sin(a) * offset;
                if (i === 0)
                    ctx.moveTo(x, y);
                else
                    ctx.lineTo(x, y);
            } ctx.closePath(); };
            ctx.save();
            ctx.globalCompositeOperation = light ? "multiply" : "screen";
            ctx.lineWidth = Math.max(.8, base * .035 * (1 + flatness * .2));
            for (let ring = 0; ring < bands; ring++) {
                const alpha = Math.max(.02, Math.min(.6, (1 - ring / bands) * .24 * opacity));
                ctx.globalAlpha = alpha;
                path(ring, chromaShift * base * .12);
                ctx.strokeStyle = `${glow}`;
                ctx.stroke();
                if (chromaShift > 0) {
                    ctx.globalAlpha = alpha * chromaShift;
                    path(ring, -chromaShift * base * .12);
                    ctx.strokeStyle = light ? "#fb51b7" : "#42e9ff";
                    ctx.stroke();
                }
                ctx.globalAlpha = alpha;
                path(ring, 0);
                const grad = ctx.createRadialGradient(cx, cy, base * ring, cx, cy, base * (ring + 1.5));
                grad.addColorStop(0, "transparent");
                grad.addColorStop(.65, main);
                grad.addColorStop(1, glow);
                ctx.strokeStyle = grad;
                ctx.stroke();
            }
            ctx.restore();
            if (noiseLevel > 0) {
                ctx.globalAlpha = Math.min(.09, noiseLevel * .09);
                ctx.fillStyle = light ? "#1b1430" : "#fff";
                const count = Math.min(1400, Math.round(w * h * .0015 * noiseLevel));
                for (let i = 0; i < count; i++) {
                    const x = ((i * 7919 + Math.floor(time * .1) * 37) % 997) / 997 * w, y = ((i * 3571 + Math.floor(time * .1) * 73) % 991) / 991 * h;
                    ctx.fillRect(x, y, .7, .7);
                }
                ctx.globalAlpha = 1;
            }
        };
        redraw.current = () => draw(elapsed);
        const tick = (now) => { if (last)
            elapsed += Math.min(48, now - last); last = now; draw(elapsed); frames++; if (now - fpsWindow > 1800) {
            if (adaptiveQuality && frames < 35 && scale > .5) {
                scale = Math.max(.5, scale - .25);
                resize();
            }
            else if (adaptiveQuality && frames > 100 && scale < (quality === "high" ? 1 : quality === "medium" ? .75 : .5)) {
                scale = Math.min(quality === "high" ? 1 : .75, scale + .25);
                resize();
            }
            fpsWindow = now;
            frames = 0;
        } frame = visible && !paused && !motion.matches ? requestAnimationFrame(tick) : 0; };
        const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !paused && !motion.matches && !frame)
            frame = requestAnimationFrame(tick);
        else if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } }), ro = new ResizeObserver(resize);
        observer.observe(root);
        ro.observe(root);
        resize();
        if (!paused && !motion.matches)
            frame = requestAnimationFrame(tick);
        const change = () => { if (motion.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw(elapsed);
        }
        else if (!motion.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        motion.addEventListener("change", change);
        return () => { observer.disconnect(); ro.disconnect(); motion.removeEventListener("change", change); if (frame)
            cancelAnimationFrame(frame); redraw.current = null; };
    }, [mode, loopColors[0], loopColors[1], centerX, centerY, ringCount, ringWidth, loopGlow, interference, depth, intensity, hoverStrength, pulseStrength, intro, color, glowColor, backgroundColor, speed, waveFrequency, waveAmplitude, distortion, chromaShift, noiseLevel, flatness, opacity, theme, cursorInteraction, cursorStrength, cursorRadius, paused, quality, adaptiveQuality, dpr]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === "touch")
        return; const r = e.currentTarget.getBoundingClientRect(); pointer.current = { ...pointer.current, x: e.clientX - r.left, y: e.clientY - r.top, active: true }; redraw.current?.(); };
    const leave = (e) => { onPointerLeave?.(e); pointer.current.active = false; pointer.current.down = false; redraw.current?.(); };
    const down = (e) => { onPointerDown?.(e); pointer.current.down = true; if (mode === "loops" && cursorInteraction && pulseStrength > 0)
        pulses.current.push(animationTime.current); redraw.current?.(); };
    const up = (e) => { onPointerUp?.(e); pointer.current.down = false; redraw.current?.(); };
    return _jsxs("div", { ref: host, className: ["velocity-chroma-waves", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: leave, onPointerDown: down, onPointerUp: up, style: { width, height, opacity, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true" }), _jsx("div", { className: "velocity-chroma-waves__content", children: children }), _jsx("style", { children: `.velocity-chroma-waves{position:relative;display:block;min-height:260px;overflow:hidden;isolation:isolate;touch-action:pan-y}.velocity-chroma-waves>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-chroma-waves__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-chroma-waves__content>*{pointer-events:auto}` })] });
}
