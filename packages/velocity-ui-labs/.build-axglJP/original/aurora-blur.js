"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
const defaultBands = [
    { color: "#18c88c", speed: 1.2, intensity: .56 }, { color: "#4c8df6", speed: .5, intensity: .4 },
    { color: "#b44cf0", speed: .68, intensity: .25 }, { color: "#15b3a3", speed: .24, intensity: .34 },
];
/** A blurred aurora sky made from drifting light bands, soft sky tints and optional cursor stirring. */
export function AuroraBlur({ layers = defaultBands, skyLayers = [{ color: "#17152b", blend: .55 }, { color: "#123b3a", blend: .3 }], speed = .3, noiseScale = 3.5, movementX = -2, movementY = -3, verticalFade = .75, bloomIntensity = 2, brightness = .8, saturation = 1, theme = "auto", backgroundColor = "transparent", curtains = 0, stars = 0, grain = 0, opacity = 1, cursorInteraction = true, cursorGlow = .5, cursorWarp = .5, cursorRadius = .3, paused = false, dpr = 2, width = "100%", height = "100%", className, style, children, onPointerMove, onPointerLeave, ...props }) {
    const canvasRef = React.useRef(null);
    const hostRef = React.useRef(null);
    const pointer = React.useRef({ x: .5, y: .5, active: false });
    React.useEffect(() => {
        const host = hostRef.current, canvas = canvasRef.current, ctx = canvas?.getContext("2d", { alpha: true });
        if (!host || !canvas || !ctx)
            return;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true, frame = 0, last = 0, elapsed = 0, w = 1, h = 1, pixelRatio = 1;
        let starsPoints = [];
        const resize = () => {
            const rect = host.getBoundingClientRect();
            w = Math.max(1, rect.width);
            h = Math.max(1, rect.height);
            pixelRatio = Math.max(1, Math.min(3, window.devicePixelRatio || 1, dpr));
            canvas.width = Math.round(w * pixelRatio);
            canvas.height = Math.round(h * pixelRatio);
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            let seed = 7919;
            const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
            starsPoints = Array.from({ length: Math.round(Math.max(0, stars) * 80) }, () => [random(), random() * .75, .3 + random() * 1.2]);
            draw(elapsed);
        };
        const draw = (time) => {
            ctx.clearRect(0, 0, w, h);
            if (backgroundColor !== "transparent") {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, w, h);
            }
            for (const layer of skyLayers.slice(0, 3)) {
                const tint = ctx.createLinearGradient(0, h, 0, 0);
                tint.addColorStop(0, layer.color);
                tint.addColorStop(1, "transparent");
                ctx.globalAlpha = Math.max(0, Math.min(1, (layer.blend ?? .4) * .35));
                ctx.fillStyle = tint;
                ctx.fillRect(0, 0, w, h);
            }
            ctx.globalAlpha = 1;
            const cursor = pointer.current, reach = Math.max(1, h * cursorRadius);
            ctx.save();
            ctx.globalCompositeOperation = theme === "light" ? "multiply" : "screen";
            ctx.filter = `blur(${Math.max(12, h / (noiseScale * 1.15))}px) saturate(${Math.max(0, saturation)}) brightness(${Math.max(0, brightness)})`;
            layers.slice(0, 6).forEach((layer, index) => {
                const layerSpeed = (layer.speed ?? 1) * speed, phase = time * .001 * layerSpeed;
                const centerX = w * (.5 + Math.sin(phase * .17 + index * 1.7) * .3 + movementX * .025);
                const centerY = h * (.76 + Math.cos(phase * .12 + index) * .09 + movementY * .012);
                const dx = cursor.active && cursorInteraction ? (cursor.x * w - centerX) * cursorWarp * .18 : 0;
                const dy = cursor.active && cursorInteraction ? (cursor.y * h - centerY) * cursorWarp * .14 : 0;
                const radiusX = w * (.38 + .08 * Math.sin(phase * .09 + index));
                const radiusY = h * (.31 + .04 * index);
                const grad = ctx.createRadialGradient(centerX + dx, centerY + dy, 0, centerX + dx, centerY + dy, Math.max(radiusX, radiusY));
                const alpha = Math.max(0, Math.min(1, (layer.intensity ?? .35) * bloomIntensity * (1 + (cursor.active && cursorInteraction ? cursorGlow * Math.max(0, 1 - Math.hypot(cursor.x * w - centerX, cursor.y * h - centerY) / reach) : 0))));
                grad.addColorStop(0, layer.color);
                grad.addColorStop(.38, layer.color);
                grad.addColorStop(1, "transparent");
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.translate(centerX + dx, centerY + dy);
                ctx.scale(1.7, Math.max(.5, radiusY / radiusX * 1.7));
                ctx.translate(-centerX - dx, -centerY - dy);
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, w, h);
                ctx.restore();
            });
            ctx.restore();
            const fade = ctx.createLinearGradient(0, 0, 0, h);
            fade.addColorStop(0, `rgba(0,0,0,${Math.max(0, Math.min(1, verticalFade))})`);
            fade.addColorStop(.45, "rgba(0,0,0,0)");
            fade.addColorStop(1, "rgba(0,0,0,0)");
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = fade;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = "source-over";
            if (curtains > 0) {
                ctx.globalAlpha = Math.min(.35, curtains * .35);
                for (let x = 0; x < w; x += Math.max(5, 18 / Math.max(.1, curtains))) {
                    const g = ctx.createLinearGradient(x, 0, x, h);
                    g.addColorStop(0, "transparent");
                    g.addColorStop(.7, "rgba(255,255,255,.18)");
                    g.addColorStop(1, "transparent");
                    ctx.fillStyle = g;
                    ctx.fillRect(x, 0, 1, h);
                }
                ctx.globalAlpha = 1;
            }
            if (stars > 0 && theme !== "light") {
                ctx.fillStyle = "white";
                starsPoints.forEach(([x, y, r], i) => { ctx.globalAlpha = .25 + .5 * (Math.sin(time * .002 + i) + 1) / 2; ctx.beginPath(); ctx.arc(x * w, y * h, r, 0, Math.PI * 2); ctx.fill(); });
                ctx.globalAlpha = 1;
            }
            if (grain > 0) {
                ctx.globalAlpha = Math.min(.13, grain * .13);
                ctx.fillStyle = "rgba(255,255,255,.8)";
                for (let i = 0, n = Math.round(w * h * .00018); i < n; i++)
                    ctx.fillRect(Math.random() * w, Math.random() * h, .7, .7);
                ctx.globalAlpha = 1;
            }
            ctx.globalAlpha = 1;
        };
        const tick = (now) => { if (last)
            elapsed += Math.min(48, now - last); last = now; draw(elapsed); frame = visible && !paused && !motion.matches ? requestAnimationFrame(tick) : 0; };
        const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !paused && !motion.matches && !frame)
            frame = requestAnimationFrame(tick);
        else if (!visible && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
        } });
        const resizeObserver = new ResizeObserver(resize);
        observer.observe(host);
        resizeObserver.observe(host);
        resize();
        if (!paused && !motion.matches)
            frame = requestAnimationFrame(tick);
        const onMotion = () => { if (motion.matches && frame) {
            cancelAnimationFrame(frame);
            frame = 0;
            draw(elapsed);
        }
        else if (!motion.matches && visible && !paused && !frame)
            frame = requestAnimationFrame(tick); };
        motion.addEventListener("change", onMotion);
        return () => { observer.disconnect(); resizeObserver.disconnect(); motion.removeEventListener("change", onMotion); if (frame)
            cancelAnimationFrame(frame); };
    }, [layers, skyLayers, speed, noiseScale, movementX, movementY, verticalFade, bloomIntensity, brightness, saturation, theme, backgroundColor, curtains, stars, grain, opacity, cursorInteraction, cursorGlow, cursorWarp, cursorRadius, paused, dpr]);
    const move = (event) => { onPointerMove?.(event); if (event.pointerType === "touch")
        return; const r = event.currentTarget.getBoundingClientRect(); pointer.current = { x: (event.clientX - r.left) / r.width, y: (event.clientY - r.top) / r.height, active: true }; };
    const leave = (event) => { onPointerLeave?.(event); pointer.current.active = false; };
    return _jsxs("div", { ref: hostRef, className: ["velocity-aurora-blur", className].filter(Boolean).join(" "), onPointerMove: move, onPointerLeave: leave, style: { width, height, opacity, ...style }, ...props, children: [_jsx("canvas", { ref: canvasRef, "aria-hidden": "true" }), _jsx("div", { className: "velocity-aurora-blur__content", children: children }), _jsx("style", { children: `.velocity-aurora-blur{position:relative;display:block;min-height:240px;overflow:hidden;isolation:isolate;touch-action:pan-y}.velocity-aurora-blur>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-aurora-blur__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-aurora-blur__content>*{pointer-events:auto}@media(prefers-reduced-motion:reduce){.velocity-aurora-blur>canvas{animation:none}}` })] });
}
