"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button.js";
const tau = Math.PI * 2;
const seed = (i) => Math.abs(Math.sin(i * 172.17 + 32.4) * 14733) % 1;
function CanvasLayer({ paint, children, className = "", paused = false, speed = 1, color = "#52d3aa" }) {
    const canvas = useRef(null);
    const elapsed = useRef(0);
    useEffect(() => {
        const el = canvas.current, ctx = el.getContext("2d");
        if (!ctx)
            return;
        const media = matchMedia("(prefers-reduced-motion:reduce)");
        let frame = 0, last = 0, w = 0, h = 0, x = 0.5, y = 0.5, started = -10, visible = true;
        function draw(now) {
            if (!ctx)
                return;
            cancelAnimationFrame(frame);
            if (!visible || !w || !h)
                return;
            if (!paused && !media.matches && last)
                elapsed.current += Math.max(0, Math.min(0.05, (now - last) / 1000)) * speed;
            last = now;
            ctx.clearRect(0, 0, w, h);
            ctx.save();
            paint({ ctx, w, h, t: elapsed.current, x: x * w, y: y * h, color, age: elapsed.current - started });
            ctx.restore();
            if (!paused && !media.matches)
                frame = requestAnimationFrame(draw);
        }
        function refresh() { last = 0; draw(performance.now()); }
        function resize() {
            const rect = el.getBoundingClientRect(), scale = Math.min(devicePixelRatio || 1, 2);
            w = rect.width;
            h = rect.height;
            el.width = Math.round(w * scale);
            el.height = Math.round(h * scale);
            ctx.setTransform(scale, 0, 0, scale, 0, 0);
            refresh();
        }
        function pointer(e) {
            const rect = el.getBoundingClientRect();
            x = (e.clientX - rect.left) / rect.width;
            y = (e.clientY - rect.top) / rect.height;
            if (e.type === "pointerdown")
                started = elapsed.current;
            if (paused || media.matches)
                refresh();
        }
        const host = el.parentElement;
        const ro = new ResizeObserver(resize), io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
        resize();
        ro.observe(el);
        io.observe(el);
        host.addEventListener("pointermove", pointer);
        host.addEventListener("pointerdown", pointer);
        media.addEventListener("change", refresh);
        return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", pointer); host.removeEventListener("pointerdown", pointer); media.removeEventListener("change", refresh); };
    }, [paint, color, paused, speed]);
    return _jsxs("div", { className: "relative isolate grid min-h-52 place-items-center overflow-hidden rounded-xl bg-slate-950 text-white " + className, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", className: "pointer-events-none absolute inset-0 -z-10 size-full" }), children] });
}
function glow({ ctx, color }, x, y, r, opacity = 1) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = gradient;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
}
function arc({ ctx, color }, x, y, r) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x, y, r, 0, tau);
    ctx.fill();
}
function waves(scene, count, amplitude, thickness) {
    const { ctx, w, h, t, color } = scene;
    ctx.strokeStyle = color;
    for (let i = 0; i < count; i++) {
        ctx.beginPath();
        ctx.lineWidth = thickness;
        ctx.globalAlpha = 0.24 + 0.55 * i / count;
        for (let x = 0; x <= w + 4; x += 4) {
            const y = h * (0.5 + amplitude * Math.sin(x * 6 / w + t + i * .14) + .12 * Math.cos(x * 2 / w - t + i * .22));
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
}
function beams(s, collide) {
    const { ctx, w, h, t, color } = s;
    for (let i = 0; i < 12; i++) {
        const phase = (t * (.22 + .18 * seed(i)) + seed(i + 12)) % 1, x = w * (i + .5) / 12, y = phase * (h + 60);
        const line = ctx.createLinearGradient(x, y - 60, x, y);
        line.addColorStop(0, "transparent");
        line.addColorStop(1, color);
        ctx.fillStyle = line;
        ctx.fillRect(x, y - 60, 2, 60);
        if (collide && y > h - 8) {
            const d = (y - h + 8) / 68;
            for (let j = 0; j < 11; j++)
                arc(s, x + (seed(j) - .5) * d * 80, h - 4 - Math.sin(Math.PI * d) * seed(j + 3) * 35, 1.4 * (1 - d));
        }
    }
    if (collide) {
        ctx.fillStyle = color;
        ctx.fillRect(0, h - 2, w, 2);
    }
}
function tile(s, kind) {
    const { w, h, ctx, x, y, color, t, age } = s;
    const size = kind === "dither" ? 7 : kind === "dot" ? 16 : 32;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    for (let a = 0; a < w + size; a += size)
        for (let b = 0; b < h + size; b += size) {
            const distance = Math.hypot(a - x, b - y), intensity = Math.exp(-distance / 115);
            ctx.globalAlpha = .12 + .7 * intensity;
            if (kind === "cube") {
                const height = 8 + intensity * 22;
                ctx.beginPath();
                ctx.moveTo(a, b - height);
                ctx.lineTo(a + 14, b + 7 - height);
                ctx.lineTo(a, b + 14 - height);
                ctx.lineTo(a - 14, b + 7 - height);
                ctx.closePath();
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(a - 14, b + 7 - height);
                ctx.lineTo(a - 14, b + 12);
                ctx.lineTo(a, b + 19);
                ctx.lineTo(a + 14, b + 12);
                ctx.lineTo(a + 14, b + 7 - height);
                ctx.moveTo(a, b + 14 - height);
                ctx.lineTo(a, b + 19);
                ctx.stroke();
            }
            else if (kind === "dither") {
                const intensity = .5 + .25 * Math.sin(a * .025 + t) + .25 * Math.cos(b * .046 - t);
                ctx.globalAlpha = 1;
                ctx.fillRect(a, b, 5 * intensity, 5 * intensity);
            }
            else if (kind === "dot") {
                arc(s, a, b, 1.3 + intensity * 2);
                if (distance < 36)
                    glow(s, a, b, 14, .3);
            }
            else {
                ctx.strokeRect(a, b, size, size);
                if (kind === "grid")
                    arc(s, a, b, 1.8);
                if (kind === "box" && distance < 72) {
                    ctx.globalAlpha *= seed(a + b * 18);
                    ctx.fillRect(a, b, size, size);
                }
                if (kind === "ripple") {
                    ctx.globalAlpha = .85 * Math.exp(-Math.abs(age * 310 - distance) / 30);
                    ctx.fillRect(a + 2, b + 2, size - 4, size - 4);
                }
            }
        }
}
function sky(s, kind) {
    const { ctx, w, h, t, color } = s;
    for (let i = 0; i < (kind === "noise" ? Math.min(25000, w * h / 15) : kind === "meteor" ? 24 : 180); i++) {
        let x = seed(i) * w, y = seed(i + 312) * h;
        const phase = (seed(i + 50) + t * .33) % 1;
        ctx.globalAlpha = .22 + .72 * Math.sin(phase * Math.PI);
        if (kind === "vortex") {
            const a = i * 2.4 + t * (1 + seed(i)), r = phase * Math.max(w, h) * .52;
            x = w * .5 + Math.cos(a) * r;
            y = h * .5 + Math.sin(a) * r * .48;
        }
        if (kind === "noise") {
            ctx.globalAlpha = seed(i + Math.floor(t * 8)) * .35;
            ctx.fillStyle = color;
            ctx.fillRect(x, y, 1.5, 1.5);
            continue;
        }
        if (kind === "meteor" || (kind === "shoot" && i % 45 === 0)) {
            x = (x + phase * w) % w;
            y = phase * (h + 60) - 20;
            const trail = ctx.createLinearGradient(x - 48, y - 34, x, y);
            trail.addColorStop(0, "transparent");
            trail.addColorStop(1, color);
            ctx.strokeStyle = trail;
            ctx.beginPath();
            ctx.moveTo(x - 48, y - 34);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
        if (kind === "spark")
            y = (y + h - t * 12 % h) % h;
        if (kind === "stars" && i % 8 === 0)
            glow(s, x, y, 12, ctx.globalAlpha * .52);
        arc(s, x, y, seed(i + 1) * 1.8 + .4);
    }
}
function wash(s, count) {
    const { w, h, t, ctx } = s;
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < count; i++) {
        const x = w * (.5 + .48 * Math.sin(t * .4 + i * 2)), y = h * (.5 + .32 * Math.cos(t * .7 + i));
        glow({ ...s, color: [s.color, "#537adc", "#b14c95"][i % 3] }, x, y, Math.max(w, h) * .44, .8);
    }
}
const scenes = {
    aurora: s => { s.ctx.filter = "blur(18px)"; waves(s, 8, .26, 13); },
    beams: s => beams(s, false), collision: s => beams(s, true), boxes: s => tile(s, "box"), cubes: s => tile(s, "cube"),
    gradient: s => glow(s, s.x, s.y, Math.max(s.w, s.h) * .75, .8),
    lines: s => waves(s, 18, .31, 1), ripple: s => tile(s, "ripple"),
    clouds: s => { s.ctx.globalCompositeOperation = "screen"; for (let i = 0; i < 55; i++)
        glow(s, (seed(i) * s.w + s.t * (7 + seed(i) * 20)) % s.w, s.h * (.44 + .3 * seed(i + 4)), 42 + 90 * seed(i + 5), .16); },
    dither: s => tile(s, "dither"), dots: s => tile(s, "dot"), stars: s => sky(s, "stars"),
    ribbons: s => { for (let i = 0; i < 5; i++) {
        const { ctx, w, h, t } = s;
        ctx.beginPath();
        ctx.moveTo(0, h * (.12 + i * .17));
        ctx.bezierCurveTo(w * .42, h * (.1 + i * .2), w * .55, h * (.5 + .28 * Math.sin(t + i)), w, h * .45);
        ctx.strokeStyle = [s.color, "#ed8a4b", "#e65777", "#7185ed", "#dbb759"][i];
        ctx.lineWidth = 3;
        ctx.stroke();
    } },
    animated: s => wash(s, 4), grid: s => tile(s, "grid"),
    lamp: s => { const { ctx, x, w, h, color } = s; ctx.fillStyle = color; ctx.fillRect(w * .25, 24, w * .5, 3); ctx.beginPath(); ctx.moveTo(w * .25, 24); ctx.lineTo(w * .75, 24); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.clip(); glow(s, w / 2, 24, w * .56, .8); },
    meteors: s => sky(s, "meteor"), noise: s => sky(s, "noise"), shooting: s => sky(s, "shoot"), sparkles: s => sky(s, "spark"),
    spot: s => glow(s, s.x, s.y, Math.max(130, s.w * .3), .68),
    spots: s => { glow(s, s.w * .18, s.h * (.4 + .22 * Math.sin(s.t)), s.w * .33, .65); glow({ ...s, color: "#416bbb" }, s.w * .8, s.h * (.4 + .22 * Math.cos(s.t)), s.w * .31, .8); },
    vortex: s => sky(s, "vortex"), waves: s => waves(s, 5, .16, 4)
};
export function AuroraControls({ children }) {
    const [paused, pause] = useState(false), [color, set] = useState("#34d399");
    return _jsx(CanvasLayer, { color: color, paused: paused, paint: scenes.aurora, children: _jsxs("div", { className: "grid gap-2", children: [children, _jsxs("label", { children: ["Wave color ", _jsx("input", { type: "color", value: color, onChange: e => set(e.target.value) })] }), _jsx(Button, { onClick: () => pause(!paused), children: paused ? "Play" : "Pause" })] }) });
}
export function AuroraBackground(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.aurora }); }
export function BeamField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.beams }); }
export function ImpactBeams(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.collision }); }
export function ReactiveBoxes(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.boxes }); }
export function CubeField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.cubes }); }
export function CursorGradient(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.gradient }); }
export function FlowLines(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.lines }); }
export function RippleGrid(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.ripple }); }
export { CloudField } from "./cloud-atlas.js";
export function DitherField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.dither }); }
export function DotGlow(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.dots }); }
export function GlowingStars(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.stars }); }
export function ConvergingRibbons(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.ribbons }); }
export function GradientMotion(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.animated }); }
export function DottedGrid(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.grid }); }
export function LampLight(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.lamp }); }
export function MeteorField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.meteors }); }
export function NoiseTexture(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.noise }); }
export function ShootingStars(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.shooting }); }
export function SparkleField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.sparkles }); }
export function TwinSpotlights(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.spots }); }
export function PointerSpotlight(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.spot }); }
export function ParticleVortex(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.vortex }); }
export function WaveField(props) { return _jsx(CanvasLayer, { ...props, paint: scenes.waves }); }
