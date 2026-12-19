"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A responsive glyph field with a moving scan that reveals selectable words. */
export function TypographicWall({ words = "Work|Studio|Journal|Archive|Careers|Press|Contact|Newsletter", colors = ["#f4f1ff", "#fb923c"], charset = "letters", layout = "scatter", direction = "down", fontSize = 13, fontWeight = 500, lineHeight = 1.8, letterSpacing = .12, density = .62, wallOpacity = .15, shimmer = .35, scrambleRate = 12, scanDuration = 2.6, holdDuration = 4.5, restDuration = .8, stagger = .45, bandWidth = .1, loop = true, shuffle = true, edgeFade = .08, interactive = true, clickToShuffle = true, paused = false, wallRef, onWordClick, className, style, ...props }) {
    const items = typeof words === "string" ? words.split("|").map(label => ({ label: label.trim() })).filter(x => x.label) : words.map(w => typeof w === "string" ? { label: w } : w);
    const canvas = React.useRef(null);
    const root = React.useRef(null);
    const [seed, setSeed] = React.useState(1);
    const [focused, setFocused] = React.useState(null);
    const [run, setRun] = React.useState(0);
    const reduced = React.useRef(false);
    const focusWord = React.useCallback((index) => setFocused(index), []);
    const remix = React.useCallback(() => { setFocused(null); setSeed(x => x + 1); setRun(x => x + 1); }, []);
    const replay = React.useCallback(() => setRun(x => x + 1), []);
    React.useImperativeHandle(wallRef, () => ({ shuffle: remix, replay, focus: focusWord }), [remix, replay, focusWord]);
    React.useEffect(() => { reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
    React.useEffect(() => {
        const el = canvas.current, host = root.current, ctx = el?.getContext("2d");
        if (!el || !host || !ctx)
            return;
        let raf = 0, last = 0, alive = true, phase = 0;
        let cols = 0, rows = 0, cellW = 0, cellH = 0, dpr = 1;
        let width = 0, height = 0;
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=<>?/\\";
        const seeded = (n) => { let x = (n + seed * 31337) >>> 0; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
        const resize = () => { const box = host.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2); width = box.width; height = box.height; el.width = Math.max(1, Math.floor(width * dpr)); el.height = Math.max(1, Math.floor(height * dpr)); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.font = `${fontWeight} ${fontSize}px ui-monospace,SFMono-Regular,monospace`; cellW = fontSize * (.62 + letterSpacing); cellH = fontSize * lineHeight; cols = Math.ceil(width / cellW); rows = Math.ceil(height / cellH); };
        const observer = new ResizeObserver(resize);
        observer.observe(host);
        resize();
        const draw = (time) => {
            if (!alive)
                return;
            const dt = Math.min(80, time - (last || time));
            last = time;
            if (!paused && !reduced.current)
                phase = (phase + dt / Math.max(1000, scanDuration * 1000)) % 1;
            ctx.clearRect(0, 0, width, height);
            ctx.font = `${fontWeight} ${fontSize}px ui-monospace,SFMono-Regular,monospace`;
            ctx.textBaseline = "middle";
            const chars = charset === "binary" ? "01" : charset === "digits" ? "0123456789" : charset === "hex" ? "0123456789ABCDEF" : charset === "symbols" ? "!@#$%&*+=<>?/" : charset === "lower" ? "abcdefghijklmnopqrstuvwxyz" : charset === "upper" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : charset === "letters" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" : charset;
            const movement = direction === "down" ? phase : direction === "up" ? 1 - phase : direction === "right" ? phase : direction === "left" ? 1 - phase : (phase + phase) % 1;
            for (let y = 0; y < rows; y++)
                for (let x = 0; x < cols; x++) {
                    const n = y * cols + x;
                    if (seeded(n) > (Math.max(0, Math.min(1, density))))
                        continue;
                    const progress = direction === "down" || direction === "up" ? y / Math.max(1, rows - 1) : direction === "diagonal" ? (x / Math.max(1, cols - 1) + y / Math.max(1, rows - 1)) / 2 : x / Math.max(1, cols - 1);
                    const dist = Math.abs(progress - movement);
                    const inBand = dist < Math.max(.015, bandWidth);
                    const shimmerTick = Math.floor((paused || reduced.current ? 0 : time) / Math.max(40, 1000 / Math.max(.1, inBand ? scrambleRate : shimmer)));
                    const idx = Math.floor(seeded(n * 73 + shimmerTick) * chars.length);
                    const edge = Math.min(x / Math.max(1, cols * edgeFade), (cols - x) / Math.max(1, cols * edgeFade), y / Math.max(1, rows * edgeFade), (rows - y) / Math.max(1, rows * edgeFade), 1);
                    const alpha = (inBand ? .72 : wallOpacity) * Math.max(.05, edge);
                    ctx.fillStyle = inBand ? colors[0] : colors[1];
                    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
                    ctx.fillText(chars[idx] || "·", x * cellW, y * cellH);
                }
            ctx.globalAlpha = 1;
            const horizontal = direction === "down" || direction === "up";
            const pos = direction === "up" || direction === "left" ? 1 - movement : movement;
            ctx.save();
            ctx.globalAlpha = .5;
            ctx.strokeStyle = colors[0];
            ctx.lineWidth = 1;
            if (horizontal) {
                const y = pos * height;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
            else {
                const x = pos * width;
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            ctx.restore();
            if (!paused && !reduced.current)
                raf = requestAnimationFrame(draw);
        };
        raf = requestAnimationFrame(draw);
        return () => { alive = false; cancelAnimationFrame(raf); observer.disconnect(); };
    }, [seed, run, colors, direction, density, wallOpacity, shimmer, scrambleRate, scanDuration, bandWidth, paused, charset, fontSize, fontWeight, lineHeight, letterSpacing, edgeFade]);
    const points = items.map((_, i) => {
        if (layout === "list")
            return { left: "8%", top: `${12 + i * 76 / Math.max(1, items.length - 1)}%` };
        if (layout === "center")
            return { left: `${50 + (i - (items.length - 1) / 2) * 4}%`, top: `${50 + (i - (items.length - 1) / 2) * 10}%` };
        if (layout === "diagonal")
            return { left: `${14 + i * 72 / Math.max(1, items.length - 1)}%`, top: `${16 + i * 68 / Math.max(1, items.length - 1)}%` };
        const r = (n) => { let x = (n + seed * 31337) >>> 0; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
        return { left: `${10 + r(i * 2) * 80}%`, top: `${12 + r(i * 2 + 1) * 76}%` };
    });
    const scanDelay = (point, i) => { const pos = direction === "down" || direction === "up" ? parseFloat(point.top) / 100 : parseFloat(point.left) / 100; return `${Math.max(0, restDuration + i * stagger * scanDuration + pos * scanDuration)}s`; };
    return _jsxs("div", { ref: root, ...props, className: ["typographic-wall relative isolate min-h-64 w-full overflow-hidden rounded-xl bg-neutral-950", className].filter(Boolean).join(" "), onClick: event => { props.onClick?.(event); if (!event.defaultPrevented && clickToShuffle && event.target === root.current)
            remix(); }, style: { "--wall-edge": `${Math.max(0, Math.min(.45, edgeFade)) * 100}%`, ...style }, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", className: "pointer-events-none absolute inset-0 h-full w-full" }), _jsx("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#000_110%)]" }), _jsx("div", { className: "absolute inset-0", children: items.map((item, i) => { const point = points[i]; const Component = item.href ? "a" : onWordClick ? "button" : "span"; const interactiveWord = !!item.href || !!onWordClick; return _jsx(Component, { ...(item.href ? { href: item.href } : {}), ...(onWordClick && !item.href ? { type: "button", onClick: () => onWordClick(item.label, i) } : {}), onPointerEnter: () => interactive && setFocused(i), onPointerLeave: () => setFocused(null), onFocus: () => interactive && setFocused(i), onBlur: () => setFocused(null), className: `absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono transition-all duration-300 ${interactiveWord ? "cursor-pointer" : ""} ${focused === null || focused === i ? "opacity-100" : "opacity-30"} ${focused === i ? "underline decoration-orange-400 underline-offset-4" : ""}`, style: { ...point, color: colors[0], fontSize: `clamp(1rem, ${Math.min(4, Math.max(1.4, item.label.length * .17))}vw, 2.5rem)`, fontWeight: 600, animation: `wall-word-in 600ms cubic-bezier(.2,.7,.2,1) ${scanDelay(point, i)} both` }, children: item.label }, `${seed}-${i}`); }) }), _jsx("style", { children: `@keyframes wall-word-in{from{opacity:0;filter:blur(12px);transform:translate(-50%,-25%)}to{opacity:1;filter:blur(0);transform:translate(-50%,-50%)}}.typographic-wall canvas{opacity:.9}.typographic-wall a:focus-visible,.typographic-wall button:focus-visible{outline:2px solid #fb923c;outline-offset:5px}@media(prefers-reduced-motion:reduce){.typographic-wall *{animation-duration:1ms!important;transition-duration:1ms!important}}` })] });
}
