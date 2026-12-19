"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A fine-grained ribbon of animated color threads with pointer-bent folds. */
export function GrainWave({ waveCount = 25, waveAmplitude = .85, waveFrequency = 4, waveWidth = 3.5, lineThickness = .2, scale = .6, speed = .4, speedVariation = .006, brightness = 1, glow = .5, grainIntensity = 50, grainSize = 1, grainRate = 0, theme = "auto", startColor, endColor, lightBackground = "#fff", darkBackground = "#0a0a0a", opacity = 1, cursorInteraction = true, cursorPull = -.6, cursorRadius = .2, cursorLight = .3, paused = false, dpr = 2, width = "100%", height = "100%", className, style, children, onPointerMove, onPointerLeave, ...props }) {
    const root = React.useRef(null);
    const canvas = React.useRef(null);
    const pointer = React.useRef({ x: 0, y: 0, active: false });
    React.useEffect(() => {
        const host = root.current, surface = canvas.current, ctx = surface?.getContext("2d");
        if (!host || !surface || !ctx)
            return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const light = theme === "light" || (theme === "auto" && window.matchMedia("(prefers-color-scheme: light)").matches);
        const from = startColor ?? (light ? "#241b31" : "#f2546b");
        const to = endColor ?? (light ? "#5a49a4" : "#5a5af0");
        const background = light ? lightBackground : darkBackground;
        let w = 1, h = 1, ratio = 1, elapsed = 0, last = 0, frame = 0, visible = true, grainStamp = -1;
        const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            if (background !== "transparent") {
                ctx.fillStyle = background;
                ctx.fillRect(0, 0, w, h);
            }
            const count = Math.round(clamp(waveCount, 2, 64)), phase = elapsed * speed, mid = h * .52;
            const ptr = pointer.current, radius = Math.max(24, h * cursorRadius), pull = cursorInteraction && ptr.active ? cursorPull : 0;
            ctx.save();
            ctx.globalAlpha = clamp(opacity, 0, 1);
            ctx.lineCap = "round";
            for (let i = 0; i < count; i++) {
                let lineLight = 0;
                const t = i / Math.max(1, count - 1), linePhase = phase * (1 + (i - count / 2) * speedVariation) + t * waveFrequency * Math.PI * 2;
                const yBase = mid + (t - .5) * h * scale * waveWidth;
                const hueMix = t, r = 242 + (90 - 242) * hueMix, g = 84 + (90 - 84) * hueMix, b = 107 + (240 - 107) * hueMix;
                const fallback = `rgb(${r | 0} ${g | 0} ${b | 0})`;
                const grad = ctx.createLinearGradient(0, 0, w, 0);
                grad.addColorStop(0, from || fallback);
                grad.addColorStop(1, to || fallback);
                ctx.beginPath();
                const steps = 100;
                for (let j = 0; j <= steps; j++) {
                    const x = (j / steps - .5) * w;
                    const nx = j / steps;
                    const wave = Math.sin(nx * Math.PI * 2 * waveFrequency + linePhase) * waveAmplitude * h * .12;
                    const fold = Math.sin(nx * Math.PI * 4 * waveFrequency - linePhase * .58 + t * 5) * waveAmplitude * h * .035;
                    const dx = x - (ptr.x - .5) * w, dy = yBase + wave + fold - ptr.y * h;
                    const influence = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.hypot(dx, dy) / radius) : 0;
                    lineLight = Math.max(lineLight, influence);
                    const y = yBase + wave + fold + influence * pull * h * .14;
                    if (j === 0)
                        ctx.moveTo(x + w / 2, y);
                    else
                        ctx.lineTo(x + w / 2, y);
                }
                ctx.strokeStyle = grad;
                ctx.lineWidth = Math.max(.3, lineThickness * Math.min(2, h / 180));
                ctx.globalAlpha = clamp(opacity * (brightness * (.3 + .7 * Math.sin(Math.PI * t)) + lineLight * cursorLight), 0, 1);
                ctx.shadowColor = from;
                ctx.shadowBlur = Math.max(0, glow) * 12 + lineLight * Math.max(0, cursorLight) * 24;
                ctx.stroke();
            }
            ctx.restore();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
            if (grainIntensity > 0) {
                const rate = Math.max(0, grainRate), stamp = rate ? Math.floor(elapsed * rate / 1000) : 0;
                if (stamp !== grainStamp) {
                    grainStamp = stamp;
                    const amount = Math.min(3200, Math.round(w * h * clamp(grainIntensity, 0, 100) * .00013));
                    ctx.globalAlpha = Math.min(.2, grainIntensity / 500);
                    ctx.fillStyle = light ? "#211a2a" : "#fff";
                    const cell = Math.max(.5, grainSize);
                    for (let i = 0; i < amount; i++) {
                        const x = (i * 7919 + stamp * 37) % w, y = (i * 3571 + stamp * 73) % h;
                        ctx.fillRect(x, y, cell, cell);
                    }
                    ctx.globalAlpha = 1;
                }
            }
        };
        const resize = () => {
            const rect = host.getBoundingClientRect();
            w = Math.max(1, rect.width);
            h = Math.max(1, rect.height);
            ratio = Math.min(window.devicePixelRatio || 1, clamp(dpr, 1, 3));
            surface.width = Math.round(w * ratio);
            surface.height = Math.round(h * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw();
        };
        const tick = (now) => { if (last)
            elapsed += Math.min(50, now - last); last = now; draw(); frame = visible && !paused && !reduced.matches ? requestAnimationFrame(tick) : 0; };
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !paused && !reduced.matches && !frame)
            frame = requestAnimationFrame(tick);
        else if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } });
        const ro = new ResizeObserver(resize);
        io.observe(host);
        ro.observe(host);
        resize();
        if (!paused && !reduced.matches)
            frame = requestAnimationFrame(tick);
        const motion = () => { if (reduced.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw();
        }
        else if (!reduced.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        reduced.addEventListener("change", motion);
        return () => { if (frame)
            cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); reduced.removeEventListener("change", motion); };
    }, [waveCount, waveAmplitude, waveFrequency, waveWidth, lineThickness, scale, speed, speedVariation, brightness, glow, grainIntensity, grainSize, grainRate, theme, startColor, endColor, lightBackground, darkBackground, opacity, cursorInteraction, cursorPull, cursorRadius, cursorLight, paused, dpr]);
    const move = (e) => { onPointerMove?.(e); if (e.pointerType === "touch")
        return; const r = e.currentTarget.getBoundingClientRect(); pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true }; };
    const leave = (e) => { onPointerLeave?.(e); pointer.current.active = false; };
    return _jsxs("div", { ref: root, className: ["velocity-grain-wave", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: leave, style: { position: "relative", display: "block", overflow: "hidden", isolation: "isolate", touchAction: "pan-y", minHeight: 240, width, height, opacity, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%" } }), _jsx("div", { style: { position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }, children: children })] });
}
