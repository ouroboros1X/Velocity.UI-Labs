"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
const DEFAULT_VAPOR_WORDS = ["Imagine", "Create", "Inspire"];
/** Cycle headlines that condense from, and dissolve into, a lightweight particle field. */
export function VaporType({ words = DEFAULT_VAPOR_WORDS, color = "currentColor", vaporColor = "#fb923c", density = .62, particleSize = 1.4, spread = 1.2, rise = 1, turbulence = .8, diffusion = .35, grain = 1, sweep = "left", stagger = .8, condense = 1.5, hold = 2.1, dissolve = 1.4, loop = true, startOnView = true, interactive = true, breath = 1, breathRadius = .8, recovery = 1.2, clickAdvance = true, pauseOnHover = true, paused = false, vaporRef, onWordChange, className, style, ...props }) {
    const list = words.length ? words : [""];
    const canvas = React.useRef(null), root = React.useRef(null);
    const [index, setIndex] = React.useState(0), [ready, setReady] = React.useState(!startOnView);
    const hovered = React.useRef(false);
    const indexRef = React.useRef(0), stage = React.useRef("condense"), stageAt = React.useRef(0), particles = React.useRef([]), pointer = React.useRef({ x: -9999, y: -9999, at: 0 }), frame = React.useRef(0), reduce = React.useRef(false), drawWord = React.useRef(() => { });
    const next = React.useCallback(() => { if (list.length < 2)
        return; const nextIndex = (indexRef.current + 1) % list.length; indexRef.current = nextIndex; setIndex(nextIndex); stage.current = "condense"; stageAt.current = performance.now(); drawWord.current(list[nextIndex]); onWordChange?.(nextIndex); }, [list, onWordChange]);
    const replay = React.useCallback(() => { indexRef.current = 0; setIndex(0); stage.current = "condense"; stageAt.current = performance.now(); drawWord.current(list[0]); onWordChange?.(0); }, [list, onWordChange]);
    React.useImperativeHandle(vaporRef, () => ({ next, replay }), [next, replay]);
    React.useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduce.current)
        setReady(true); }, []);
    React.useEffect(() => { if (!startOnView || !root.current)
        return; const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting)
        setReady(true); }, { threshold: .1 }); obs.observe(root.current); return () => obs.disconnect(); }, [startOnView]);
    React.useEffect(() => {
        const canvasEl = canvas.current, host = root.current, ctx = canvasEl?.getContext("2d");
        if (!canvasEl || !host || !ctx)
            return;
        let alive = true, raf = 0, last = 0, width = 0, height = 0, dpr = 1;
        const resize = () => {
            const rect = host.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            dpr = Math.min(2, window.devicePixelRatio || 1);
            canvasEl.width = Math.max(1, Math.round(width * dpr));
            canvasEl.height = Math.max(1, Math.round(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            drawWord.current(list[indexRef.current] || "");
        };
        const sample = (word) => {
            const off = document.createElement("canvas"), o = off.getContext("2d");
            if (!o)
                return;
            off.width = Math.max(1, Math.round(width));
            off.height = Math.max(1, Math.round(height));
            o.textAlign = "center";
            o.textBaseline = "middle";
            const computed = getComputedStyle(host), fontSize = Math.min(parseFloat(computed.fontSize) || 64, width / Math.max(2, word.length * .64));
            o.font = `${computed.fontWeight || 600} ${fontSize}px ${computed.fontFamily || "sans-serif"}`;
            const maxWidth = Math.max(1, width - 32);
            o.fillStyle = "#fff";
            o.fillText(word, width / 2, height / 2, maxWidth);
            const image = o.getImageData(0, 0, off.width, off.height).data;
            const stride = Math.max(2, Math.round(4 / Math.max(.2, density * grain)));
            const next = [];
            let ordinal = 0;
            for (let y = 0; y < off.height; y += stride)
                for (let x = 0; x < off.width; x += stride) {
                    if (image[(y * off.width + x) * 4 + 3] > 100) {
                        const seed = (Math.sin((x * 127.1 + y * 311.7 + ordinal * 74.7) * .013) * 43758.5453) % 1;
                        next.push({ x: width / 2 + (seed - .5) * width * spread, y: height * .7 - Math.abs(seed) * height * .45, tx: x, ty: y, vx: 0, vy: 0, seed });
                        ordinal++;
                    }
                }
            particles.current = next;
        };
        drawWord.current = sample;
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        resize();
        const draw = (now) => {
            if (!alive)
                return;
            const dt = Math.min(50, now - (last || now));
            last = now;
            ctx.clearRect(0, 0, width, height);
            const reduceMotion = reduce.current || paused;
            if (ready && !reduceMotion && !(pauseOnHover && hovered.current)) {
                const elapsed = (now - stageAt.current) / 1000;
                if (stage.current === "condense" && elapsed >= condense) {
                    stage.current = "hold";
                    stageAt.current = now;
                }
                else if (stage.current === "hold" && elapsed >= hold) {
                    if (loop && list.length > 1) {
                        stage.current = "dissolve";
                        stageAt.current = now;
                    }
                    else
                        stage.current = "hold";
                }
                else if (stage.current === "dissolve" && elapsed >= dissolve) {
                    stage.current = "rest";
                    stageAt.current = now;
                }
                else if (stage.current === "rest" && elapsed >= Math.max(0, hold * .15)) {
                    const n = (indexRef.current + 1) % list.length;
                    indexRef.current = n;
                    setIndex(n);
                    stage.current = "condense";
                    stageAt.current = now;
                    drawWord.current(list[n]);
                    onWordChange?.(n);
                }
            }
            const elapsed = Math.max(0, (now - stageAt.current) / 1000);
            const progress = reduceMotion ? 1 : stage.current === "condense" ? Math.min(1, elapsed / Math.max(.1, condense)) : stage.current === "dissolve" ? Math.max(0, 1 - elapsed / Math.max(.1, dissolve)) : stage.current === "rest" ? 0 : 1;
            const mouse = pointer.current, near = now - mouse.at < recovery * 1000;
            const baseColor = color === "currentColor" ? getComputedStyle(host).color : color;
            for (const p of particles.current) {
                let x = p.x + (p.tx - p.x) * progress, y = p.y + (p.ty - p.y) * progress, alpha = progress;
                if (stage.current === "dissolve" || stage.current === "rest") {
                    const v = Math.min(1, elapsed / Math.max(.1, dissolve));
                    x = p.tx + p.seed * turbulence * 36 * v;
                    y = p.ty - rise * fontPx(host) * v + (p.seed - .5) * diffusion * 50 * v;
                    alpha = 1 - v;
                }
                if (interactive && near) {
                    const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy), rad = Math.max(24, fontPx(host) * breathRadius);
                    if (d < rad) {
                        const force = (1 - d / rad) * breath * 18;
                        x += dx / (d || 1) * force;
                        y += dy / (d || 1) * force;
                    }
                }
                if (stage.current === "condense" && sweep !== "scatter") {
                    const wave = sweep === "right" ? 1 - p.tx / Math.max(1, width) : sweep === "center" ? Math.abs(p.tx - width / 2) / (width / 2) : sweep === "top" ? p.ty / Math.max(1, height) : p.tx / Math.max(1, width);
                    alpha *= Math.min(1, Math.max(0, (progress - wave * (1 - stagger)) * 4 + 0.25));
                }
                ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
                ctx.fillStyle = stage.current === "condense" && progress < .9 ? vaporColor : baseColor;
                ctx.beginPath();
                ctx.arc(x, y, Math.max(.5, particleSize), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            if (ready && !reduceMotion)
                raf = requestAnimationFrame(draw);
        };
        if (ready) {
            stageAt.current = performance.now();
            raf = requestAnimationFrame(draw);
        }
        else {
            ctx.clearRect(0, 0, width, height);
        }
        return () => { alive = false; cancelAnimationFrame(raf); observer.disconnect(); };
    }, [ready, paused, pauseOnHover, list, condense, hold, dissolve, loop, density, particleSize, spread, rise, turbulence, diffusion, grain, sweep, stagger, interactive, breath, breathRadius, recovery, color, vaporColor]);
    const move = (event) => { props.onPointerMove?.(event); if (!interactive || event.pointerType === "touch")
        return; const r = event.currentTarget.getBoundingClientRect(); pointer.current = { x: event.clientX - r.left, y: event.clientY - r.top, at: performance.now() }; };
    return _jsxs("div", { ref: root, ...props, role: "img", "aria-label": list[index] || "", "aria-live": "polite", onPointerMove: move, onPointerEnter: event => { props.onPointerEnter?.(event); hovered.current = true; }, onPointerLeave: event => { props.onPointerLeave?.(event); hovered.current = false; }, onClick: event => { props.onClick?.(event); if (clickAdvance && !event.defaultPrevented)
            next(); }, className: ["vapor-type relative grid min-h-36 w-full place-items-center overflow-visible", className].filter(Boolean).join(" "), style: { fontSize: "clamp(2rem, 9vw, 7rem)", fontWeight: 700, letterSpacing: "-.04em", ...style }, children: [_jsx("span", { "aria-hidden": "true", className: "invisible col-start-1 row-start-1 whitespace-nowrap", children: list.reduce((a, b) => a.length > b.length ? a : b, "") }), _jsx("canvas", { ref: canvas, "aria-hidden": "true", className: "absolute inset-0 h-full w-full" }), _jsx("span", { className: "sr-only", children: list[index] }), _jsx("style", { children: `.vapor-type{cursor:${interactive ? "crosshair" : "default"}}@media(prefers-reduced-motion:reduce){.vapor-type{cursor:inherit}}` })] });
}
function fontPx(node) { return Math.max(20, parseFloat(getComputedStyle(node).fontSize) || 48); }
