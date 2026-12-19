"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
export function GradientBars({ barCount = 8, gradientPower = .2, balance = .15, speed = .1, phaseSpread = 4, mirrorRepeat = 2, alternateDirection = 0, invertSpeed = .2, phaseRange = 2, curvePower = 1, easingMode = 0, vertical = true, color = "#fff", backgroundColor = "#080a10", opacity = 1, cursorInteraction = false, paused = false, dpr = 2, width = "100%", height = "100%", className, style, children, ...props }) {
    const root = React.useRef(null), canvas = React.useRef(null), pointer = React.useRef(0), drawRef = React.useRef(() => { });
    React.useEffect(() => {
        const el = root.current, c = canvas.current, ctx = c?.getContext("2d");
        if (!el || !c || !ctx)
            return;
        let w = 1, h = 1, t = 0, last = 0, frame = 0, visible = true;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)");
        const draw = () => { ctx.clearRect(0, 0, w, h); ctx.fillStyle = backgroundColor; ctx.fillRect(0, 0, w, h); const count = Math.max(1, Math.min(32, Math.round(barCount))), n = Math.max(1, Math.min(8, Math.round(mirrorRepeat))), size = (vertical ? w : h) / count, extent = vertical ? h : w; for (let i = 0; i < count; i++) {
            for (let j = 0; j < n; j++) {
                let phase = t * speed + i * phaseSpread + j * phaseRange + (cursorInteraction ? pointer.current * (i % 2 ? -.35 : .35) : 0);
                if (alternateDirection && i % 2)
                    phase = -phase;
                phase += Math.sin(t * invertSpeed + i * .4) * .5;
                let p = (phase % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2);
                if (easingMode === 0)
                    p = Math.pow(p, Math.max(.2, curvePower));
                else if (easingMode === 1)
                    p = 1 - Math.pow(1 - p, Math.max(.2, curvePower));
                else
                    p = p < .5 ? .5 * Math.pow(2 * p, Math.max(.2, curvePower)) : 1 - .5 * Math.pow(2 * (1 - p), Math.max(.2, curvePower));
                const shift = (p - .5) * extent * .7, repeat = extent / n;
                ctx.save();
                ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
                if (vertical)
                    ctx.translate(0, j * repeat);
                else
                    ctx.translate(j * repeat, 0);
                const g = vertical ? ctx.createLinearGradient(0, shift, 0, shift + repeat) : ctx.createLinearGradient(shift, 0, shift + repeat, 0);
                const power = Math.max(0, Math.min(1, gradientPower)), bal = Math.max(0, Math.min(1, balance));
                g.addColorStop(0, backgroundColor);
                g.addColorStop(Math.max(.01, Math.min(.48, .5 - power * .45)), backgroundColor);
                g.addColorStop(Math.max(.02, Math.min(.98, .5 + bal * .35)), color);
                g.addColorStop(1, backgroundColor);
                ctx.fillStyle = g;
                if (vertical)
                    ctx.fillRect(i * size, 0, size + 1, repeat);
                else
                    ctx.fillRect(0, i * size, repeat, size + 1);
                ctx.restore();
            }
        } };
        const resize = () => { const r = el.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); const ratio = Math.min(window.devicePixelRatio || 1, Math.max(1, dpr)); c.width = Math.round(w * ratio); c.height = Math.round(h * ratio); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); draw(); };
        drawRef.current = draw;
        const tick = (now) => { if (last)
            t += Math.min(48, now - last) * .001; last = now; draw(); frame = visible && !paused && !reduce.matches ? requestAnimationFrame(tick) : 0; };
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
        const motion = () => { if (reduce.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw();
        }
        else if (!reduce.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        reduce.addEventListener("change", motion);
        return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); reduce.removeEventListener("change", motion); drawRef.current = () => { }; };
    }, [barCount, gradientPower, balance, speed, phaseSpread, mirrorRepeat, alternateDirection, invertSpeed, phaseRange, curvePower, easingMode, vertical, color, backgroundColor, opacity, cursorInteraction, paused, dpr]);
    const move = (e) => { if (e.pointerType === "touch")
        return; const r = e.currentTarget.getBoundingClientRect(); pointer.current = vertical ? (e.clientY - r.top) / Math.max(1, r.height) : (e.clientX - r.left) / Math.max(1, r.width); drawRef.current(); };
    return _jsxs("div", { ref: root, className: ["velocity-gradient-bars", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: () => { pointer.current = 0; drawRef.current(); }, style: { position: "relative", display: "block", overflow: "hidden", width, height, minHeight: 220, opacity, ...style }, ...props, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%" } }), _jsx("div", { style: { position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }, children: children })] });
}
