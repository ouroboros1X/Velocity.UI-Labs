"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Glossy liquid-metal columns with flowing refraction and reflected light. */
export function LiquidBars({ color = "#82d8ed", barCount = 8, speed = .45, scale = 1, waveComplexity = 3, waveAmplitude = .24, reflectionFrequency = 5, streakIntensity = .7, metallicContrast = .72, highlightWarmth = .28, refractionStrength = .45, edgeWidth = .14, edgeSoftness = .12, fresnelIntensity = .8, edgeHighlight = .72, gapDarkness = .85, refractionWaveSpeed = .8, refractionWaveFrequency = 4, opacity = 1, paused = false, width = "100%", height = "100%", className, style, children, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null);
    React.useEffect(() => {
        const el = root.current, c = canvas.current, ctx = c?.getContext("2d");
        if (!el || !c || !ctx)
            return;
        let w = 1, h = 1, time = 0, last = 0, frame = 0, visible = true;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)");
        const count = Math.max(1, Math.min(32, Math.round(barCount)));
        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            const bw = w / count, gap = Math.max(0, bw * .1), amp = Math.max(0, waveAmplitude) * h * .38 * Math.max(.2, scale), complex = Math.max(1, Math.min(12, waveComplexity)), cycles = Math.max(.2, refractionWaveFrequency), dark = Math.max(0, Math.min(1, gapDarkness));
            ctx.fillStyle = `rgba(3,8,16,${dark})`;
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < count; i++) {
                const left = i * bw + gap / 2, right = (i + 1) * bw - gap / 2, phase = i * .73;
                ctx.save();
                ctx.beginPath();
                for (let y = 0; y <= h; y += 4) {
                    const u = y / Math.max(1, h), wave = Math.sin(u * Math.PI * cycles + time * refractionWaveSpeed + phase) * amp + Math.sin(u * Math.PI * complex * cycles - time * speed + phase * 1.7) * amp * .32;
                    const x = left + wave;
                    if (y === 0)
                        ctx.moveTo(x, y);
                    else
                        ctx.lineTo(x, y);
                }
                for (let y = h; y >= 0; y -= 4) {
                    const u = y / Math.max(1, h), wave = Math.sin(u * Math.PI * cycles + time * refractionWaveSpeed + phase) * amp + Math.sin(u * Math.PI * complex * cycles - time * speed + phase * 1.7) * amp * .32;
                    ctx.lineTo(right + wave, y);
                }
                ctx.closePath();
                ctx.clip();
                const x = (left + right) / 2, grad = ctx.createLinearGradient(left, 0, right, 0), c = color;
                grad.addColorStop(0, "#06121c");
                grad.addColorStop(Math.max(.02, Math.min(.42, edgeWidth)), c);
                grad.addColorStop(.5, metallicContrast > .5 ? "#f8fdff" : c);
                grad.addColorStop(Math.max(.58, Math.min(.98, 1 - edgeWidth)), c);
                grad.addColorStop(1, "#020810");
                ctx.fillStyle = grad;
                ctx.globalAlpha = opacity;
                ctx.fillRect(left - amp, 0, right - left + amp * 2, h);
                const streaks = Math.max(1, Math.round(reflectionFrequency));
                for (let s = 0; s < streaks; s++) {
                    const pos = ((s / streaks + time * speed * .08 + i * .037) % 1), y = pos * h;
                    const band = ctx.createLinearGradient(0, y - h * .08, 0, y + h * .08);
                    band.addColorStop(0, "rgba(255,255,255,0)");
                    band.addColorStop(.5, `rgba(255,${Math.round(218 + highlightWarmth * 35)},${Math.round(190 + highlightWarmth * 65)},${Math.min(.8, streakIntensity * .32)})`);
                    band.addColorStop(1, "rgba(255,255,255,0)");
                    ctx.globalAlpha = opacity;
                    ctx.fillStyle = band;
                    ctx.fillRect(left - amp, y - h * .08, right - left + amp * 2, h * .16);
                }
                const edge = ctx.createLinearGradient(left, 0, right, 0);
                edge.addColorStop(0, `rgba(225,250,255,${Math.min(1, edgeHighlight * fresnelIntensity)})`);
                edge.addColorStop(Math.max(.02, Math.min(.45, edgeSoftness)), "rgba(255,255,255,0)");
                edge.addColorStop(.5, "rgba(255,255,255,0)");
                edge.addColorStop(Math.max(.55, Math.min(.98, 1 - edgeSoftness)), "rgba(255,255,255,0)");
                edge.addColorStop(1, `rgba(255,${Math.round(225 + highlightWarmth * 30)},${Math.round(205 + highlightWarmth * 50)},${Math.min(1, edgeHighlight * fresnelIntensity)})`);
                ctx.fillStyle = edge;
                ctx.globalAlpha = opacity;
                ctx.fillRect(left - amp, 0, right - left + amp * 2, h);
                ctx.restore();
                void x;
                void refractionStrength;
            }
        };
        const resize = () => { const r = el.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); const d = Math.min(2, window.devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); draw(); };
        const tick = (now) => { if (last)
            time += Math.min(50, now - last) * .001; last = now; draw(); frame = visible && !paused && !reduce.matches ? requestAnimationFrame(tick) : 0; };
        const ro = new ResizeObserver(resize), io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !paused && !reduce.matches && !frame)
            frame = requestAnimationFrame(tick);
        else if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } });
        ro.observe(el);
        io.observe(el);
        resize();
        if (!paused && !reduce.matches)
            frame = requestAnimationFrame(tick);
        const change = () => { if (reduce.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw();
        }
        else if (!reduce.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        reduce.addEventListener("change", change);
        return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); reduce.removeEventListener("change", change); };
    }, [color, barCount, speed, scale, waveComplexity, waveAmplitude, reflectionFrequency, streakIntensity, metallicContrast, highlightWarmth, refractionStrength, edgeWidth, edgeSoftness, fresnelIntensity, edgeHighlight, gapDarkness, refractionWaveSpeed, refractionWaveFrequency, opacity, paused]);
    return _jsxs("div", { ref: root, className: ["velocity-liquid-bars", className].filter(Boolean).join(" "), style: { position: "relative", display: "block", overflow: "hidden", width, height, minHeight: 220, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%" } }), _jsx("div", { style: { position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }, children: children })] });
}
