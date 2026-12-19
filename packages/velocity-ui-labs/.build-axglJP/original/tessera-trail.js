"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** Stamps animated letter tiles along a pointer trail. */
export function TesseraTrail({ text = "CREATE", colors = ["#5227FF", "#FF9FFC"], textColor = "#FFFFFF", cellSize = 40, gap = 4, radius = 9, life = 1.1, maxTiles = 60, pop = 1, exitScale = 0.5, jitter = 0.4, gloss = 0.6, spread = 3, burst = true, autoplay = false, autoplaySpeed = 1, idleDelay = 1500, interactive = true, fontWeight = 600, fontFamily = "inherit", className, style, children, trailRef, ...props }) {
    const host = React.useRef(null);
    const canvas = React.useRef(null);
    const tiles = React.useRef([]);
    const chars = React.useRef(Array.from(text).filter(c => c !== " "));
    const charIndex = React.useRef(0);
    const frame = React.useRef(0);
    const lastStamp = React.useRef(null);
    const pointer = React.useRef({ x: 0, y: 0, inside: false, lastMove: 0 });
    const reduced = React.useRef(false);
    const options = React.useRef({ colors, textColor, cellSize, gap, radius, life, maxTiles, pop, exitScale, jitter, gloss, spread, burst, autoplay, autoplaySpeed, idleDelay, interactive, fontWeight, fontFamily });
    options.current = { colors, textColor, cellSize, gap, radius, life, maxTiles, pop, exitScale, jitter, gloss, spread, burst, autoplay, autoplaySpeed, idleDelay, interactive, fontWeight, fontFamily };
    chars.current = Array.from(text).filter(c => c !== " ");
    const clear = React.useCallback(() => { tiles.current = []; draw(); }, []);
    function stamp(x, y, kick = 0) {
        const o = options.current, size = Math.max(12, o.cellSize), step = size + Math.max(0, o.gap);
        const gx = Math.floor(x / step) * step + step / 2, gy = Math.floor(y / step) * step + step / 2;
        if (lastStamp.current && Math.hypot(lastStamp.current.x - gx, lastStamp.current.y - gy) < step * 0.5)
            return;
        lastStamp.current = { x: gx, y: gy };
        const letters = chars.current;
        if (!letters.length)
            return;
        tiles.current.push({ x: gx, y: gy, char: letters[charIndex.current++ % letters.length], born: performance.now(), angle: reduced.current ? 0 : (Math.random() - .5) * o.jitter * .42, kick: reduced.current ? 0 : kick, seed: Math.random() });
        if (tiles.current.length > o.maxTiles)
            tiles.current.splice(0, tiles.current.length - o.maxTiles);
        ensureFrame();
    }
    function burstAt(x, y) {
        const o = options.current, step = Math.max(12, o.cellSize) + o.gap, rings = Math.max(1, Math.min(6, Math.round(o.spread)));
        for (let ring = 1; ring <= rings; ring++) {
            for (let dx = -ring; dx <= ring; dx++)
                for (let dy = -ring; dy <= ring; dy++) {
                    if (Math.abs(dx) + Math.abs(dy) !== ring)
                        continue;
                    stamp(x + dx * step, y + dy * step, (rings - ring + 1) / rings);
                }
        }
        lastStamp.current = null;
    }
    React.useImperativeHandle(trailRef, () => ({ burst: burstAt, clear }), [clear]);
    function draw() {
        const el = canvas.current, box = host.current;
        if (!el || !box)
            return;
        const rect = box.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (el.width !== Math.round(rect.width * dpr) || el.height !== Math.round(rect.height * dpr)) {
            el.width = Math.round(rect.width * dpr);
            el.height = Math.round(rect.height * dpr);
            el.style.width = `${rect.width}px`;
            el.style.height = `${rect.height}px`;
        }
        const ctx = el.getContext("2d");
        if (!ctx)
            return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);
        const o = options.current, now = performance.now(), size = Math.max(12, o.cellSize), tileSize = Math.max(8, size - o.gap);
        tiles.current = tiles.current.filter(t => now - t.born < o.life * 1000);
        for (const tile of tiles.current) {
            const lifetime = Math.max(1, o.life * 1000), age = Math.max(0, (now - tile.born) / lifetime), fade = Math.min(1, age * 8, (1 - age) * 4);
            const ease = 1 - Math.pow(1 - Math.min(1, age * 6), 3), scale = 1 + Math.sin(Math.min(1, age * 7) * Math.PI) * .12 * (reduced.current ? 0 : o.pop) - age * (1 - o.exitScale);
            const side = tileSize * Math.max(.15, scale), hue = tile.seed;
            const fill = ctx.createLinearGradient(tile.x - size / 2, tile.y - size / 2, tile.x + size / 2, tile.y + size / 2);
            fill.addColorStop(0, o.colors[hue < .5 ? 0 : 1]);
            fill.addColorStop(1, o.colors[hue < .5 ? 1 : 0]);
            ctx.save();
            ctx.globalAlpha = Math.max(0, fade);
            ctx.translate(tile.x, tile.y + (reduced.current ? 0 : tile.kick * ease * 5));
            ctx.rotate(tile.angle * (1 - age));
            ctx.scale(side / tileSize, side / tileSize);
            ctx.beginPath();
            ctx.roundRect(-tileSize / 2, -tileSize / 2, tileSize, tileSize, Math.min(o.radius, tileSize / 2));
            ctx.fillStyle = fill;
            ctx.fill();
            if (o.gloss > 0) {
                ctx.globalAlpha *= o.gloss * .28;
                ctx.fillStyle = "white";
                ctx.beginPath();
                ctx.roundRect(-tileSize / 2 + 2, -tileSize / 2 + 2, tileSize - 4, tileSize * .38, Math.min(o.radius, tileSize / 2));
                ctx.fill();
            }
            ctx.globalAlpha = Math.max(0, fade);
            ctx.fillStyle = o.textColor;
            ctx.font = `${o.fontWeight} ${Math.round(tileSize * .48)}px ${o.fontFamily}`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(tile.char, 0, 1);
            ctx.restore();
        }
    }
    function ensureFrame() {
        if (frame.current)
            return;
        const tick = () => {
            frame.current = 0;
            const p = pointer.current, o = options.current, now = performance.now();
            if (o.autoplay && !reduced.current && !p.inside && now - p.lastMove > o.idleDelay) {
                const hostRect = host.current?.getBoundingClientRect();
                if (hostRect) {
                    const t = now / 1000 * o.autoplaySpeed;
                    stamp(hostRect.width / 2 + Math.sin(t) * hostRect.width * .3, hostRect.height / 2 + Math.cos(t * .7) * hostRect.height * .25);
                }
            }
            draw();
            if (tiles.current.length || options.current.autoplay)
                frame.current = requestAnimationFrame(tick);
        };
        frame.current = requestAnimationFrame(tick);
    }
    React.useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        reduced.current = media.matches;
        const onMotion = () => { reduced.current = media.matches; };
        media.addEventListener("change", onMotion);
        const observer = new ResizeObserver(draw);
        if (host.current)
            observer.observe(host.current);
        draw();
        return () => { media.removeEventListener("change", onMotion); observer.disconnect(); if (frame.current)
            cancelAnimationFrame(frame.current); };
    }, []);
    function onPointerMove(event) {
        props.onPointerMove?.(event);
        if (!interactive || event.pointerType === "touch" && !pointer.current.inside)
            return;
        const rect = event.currentTarget.getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
        pointer.current = { x, y, inside: true, lastMove: performance.now() };
        stamp(x, y);
    }
    function onPointerDown(event) {
        props.onPointerDown?.(event);
        if (!interactive)
            return;
        const rect = event.currentTarget.getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
        pointer.current = { x, y, inside: true, lastMove: performance.now() };
        stamp(x, y);
        if (burst && !reduced.current)
            burstAt(x, y);
    }
    return _jsxs("div", { ...props, ref: host, onPointerMove: onPointerMove, onPointerDown: onPointerDown, onPointerLeave: event => { props.onPointerLeave?.(event); pointer.current.inside = false; lastStamp.current = null; }, className: className, style: { position: "relative", minHeight: 240, overflow: "hidden", touchAction: "pan-y", ...style }, children: [_jsx("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, pointerEvents: "none" } }), children && _jsx("div", { style: { position: "relative", zIndex: 1, pointerEvents: "none" }, children: children })] });
}
