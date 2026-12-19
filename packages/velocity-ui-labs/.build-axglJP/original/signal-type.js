"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
/** A neon-like headline that flickers through a staggered power-on sequence. */
export function SignalType({ text = "Open to possibility", trigger = "view", order = "random", unlit = "outline", color = "currentColor", glowColor = "#f97316", glow = .45, flickers = 2, speed = 1, stagger = .045, delay = .15, interference = .8, interferenceRadius = 90, instability = .12, loop = false, loopDelay = 6, seed = 0, paused = false, as = "span", signalRef, onComplete, className, style, ...props }) {
    const chars = Array.from(text);
    const [lit, setLit] = React.useState(() => chars.map(() => paused));
    const [flick, setFlick] = React.useState([]);
    const timers = React.useRef([]);
    const unstable = React.useRef(null);
    const started = React.useRef(false);
    const root = React.useRef(null);
    const clear = React.useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; if (unstable.current)
        clearInterval(unstable.current); unstable.current = null; }, []);
    const reduced = React.useCallback(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
    const powerDown = React.useCallback(() => { clear(); started.current = false; setLit(chars.map(() => false)); setFlick([]); }, [clear, chars.join("")]);
    const ignite = React.useCallback(() => {
        clear();
        started.current = true;
        if (paused || reduced()) {
            setLit(chars.map(() => true));
            setFlick([]);
            onComplete?.();
            return;
        }
        let indexes = chars.map((_, i) => i).filter(i => !/\s/.test(chars[i]));
        let seedValue = (seed || Date.now()) | 0;
        const random = () => { seedValue = (seedValue * 1664525 + 1013904223) | 0; return (seedValue >>> 0) / 4294967296; };
        if (order === "random")
            indexes.sort(() => random() - .5);
        if (order === "center")
            indexes.sort((a, b) => Math.abs(a - (chars.length - 1) / 2) - Math.abs(b - (chars.length - 1) / 2));
        if (order === "end")
            indexes.reverse();
        setLit(chars.map(c => /\s/.test(c)));
        indexes.forEach((index, pos) => {
            const start = Math.max(0, delay * 1000 + pos * stagger * 1000 / Math.max(.1, speed));
            const count = Math.max(0, Math.floor(flickers));
            for (let n = 0; n < count; n++)
                timers.current.push(setTimeout(() => setLit(current => current.map((v, i) => i === index ? !v : v)), start + n * 90 / Math.max(.1, speed)));
            timers.current.push(setTimeout(() => setLit(current => current.map((v, i) => i === index ? true : v)), start + count * 90 / Math.max(.1, speed) + 60));
        });
        const total = Math.max(0, delay * 1000 + (indexes.length - 1) * stagger * 1000 / Math.max(.1, speed) + flickers * 90 / Math.max(.1, speed) + 80);
        timers.current.push(setTimeout(() => { setLit(chars.map(() => true)); setFlick([]); onComplete?.(); }, total));
    }, [clear, paused, reduced, chars.join(""), seed, order, delay, stagger, speed, flickers, onComplete]);
    const cycle = React.useCallback(() => { powerDown(); timers.current.push(setTimeout(ignite, 180)); }, [powerDown, ignite]);
    React.useImperativeHandle(signalRef, () => ({ ignite, cycle, powerDown }), [ignite, cycle, powerDown]);
    React.useEffect(() => { setLit(chars.map(() => paused)); started.current = false; clear(); }, [text, paused, clear]);
    React.useEffect(() => { if (paused || reduced())
        setLit(chars.map(() => true));
    else if (trigger === "mount")
        ignite(); }, [trigger, paused, ignite, chars.join(""), reduced]);
    React.useEffect(() => { if (trigger !== "view" || !root.current)
        return; const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started.current)
        ignite(); }, { threshold: .45 }); obs.observe(root.current); return () => obs.disconnect(); }, [trigger, ignite]);
    React.useEffect(() => { if (!loop)
        return; const id = window.setInterval(() => { if (trigger !== "view" || root.current?.getBoundingClientRect().top < innerHeight)
        cycle(); }, Math.max(1000, loopDelay * 1000)); return () => window.clearInterval(id); }, [loop, loopDelay, trigger, cycle]);
    React.useEffect(() => () => clear(), [clear]);
    const onMove = (event) => { props.onPointerMove?.(event); if (interference <= 0 || reduced())
        return; const bounds = event.currentTarget.getBoundingClientRect(); const x = event.clientX - bounds.left; const widths = event.currentTarget.querySelectorAll("[data-signal-letter]"); const affected = []; widths.forEach((el, i) => { const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2 - bounds.left; if (Math.abs(cx - x) < interferenceRadius * interference)
        affected.push(i); }); setFlick(affected); for (const i of affected)
        if (Math.random() < interference * .35)
            setLit(v => v.map((on, j) => j === i ? false : on)); };
    const Tag = as;
    const outline = unlit === "outline" ? `-webkit-text-stroke:${1}px color-mix(in srgb,${color} ${28}%,transparent);color:transparent` : unlit === "dim" ? `opacity:.25` : "opacity:0";
    return _jsxs(Tag, { ref: root, ...props, "aria-label": text, "aria-busy": lit.some((v, i) => !v && !/\s/.test(chars[i])), className: ["signal-type", className].filter(Boolean).join(" "), onPointerMove: onMove, onPointerLeave: event => { props.onPointerLeave?.(event); setFlick([]); if (trigger === "hover")
            powerDown(); }, onPointerEnter: event => { props.onPointerEnter?.(event); if (trigger === "hover")
            ignite(); }, onClick: event => { props.onClick?.(event); if (!event.defaultPrevented && trigger !== "manual")
            cycle(); }, style: { display: "inline", color, fontWeight: 600, ...style }, children: [_jsx("span", { "aria-hidden": "true", children: chars.map((char, i) => _jsx("span", { "data-signal-letter": true, style: { display: /\s/.test(char) ? "inline" : "inline-block", whiteSpace: "pre", color: lit[i] ? color : undefined, opacity: lit[i] ? 1 : undefined, filter: lit[i] ? `drop-shadow(0 0 ${Math.max(0, glow) * 14}px ${glowColor})` : undefined, textShadow: lit[i] ? `0 0 ${Math.max(0, glow) * 9}px ${glowColor}` : undefined, transition: "color 100ms ease, opacity 100ms ease", ...(lit[i] ? {} : { WebkitTextStroke: unlit === "outline" ? "1px currentColor" : undefined, opacity: unlit === "dim" ? .25 : unlit === "none" ? 0 : 1 }) }, className: flick.includes(i) ? "signal-type__flick" : "", children: char }, i)) }), _jsx("style", { children: `.signal-type{cursor:${trigger === "hover" ? "pointer" : "inherit"}}.signal-type__flick{animation:signal-flick 110ms steps(2,end) infinite}@keyframes signal-flick{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){.signal-type__flick{animation:none}}` })] });
}
