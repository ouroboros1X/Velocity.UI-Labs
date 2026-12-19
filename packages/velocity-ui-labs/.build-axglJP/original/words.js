"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button.js";
function useFrame(count, interval, loop) {
    const [frame, set] = useState(0);
    useEffect(() => {
        const mq = matchMedia("(prefers-reduced-motion: reduce)");
        let timer;
        function start() {
            clearInterval(timer);
            set(mq.matches && !loop ? count : 0);
            if (mq.matches || !count)
                return;
            let i = 0;
            timer = setInterval(() => { i++; set(loop ? i % count : i); if (!loop && i >= count)
                clearInterval(timer); }, Math.max(25, interval));
        }
        start();
        mq.addEventListener("change", start);
        return () => { clearInterval(timer); mq.removeEventListener("change", start); };
    }, [count, interval, loop]);
    return frame;
}
function WordCycle({ words, interval = 2200, mode }) {
    const index = useFrame(words.length, interval, true);
    const word = words[index] ?? words[0] ?? "";
    return _jsx("span", { className: "inline-grid align-middle " + (mode === "box" ? "overflow-hidden rounded-lg border bg-muted px-3 py-1" : ""), style: mode === "layout" ? { minWidth: Math.max(0, ...words.map(w => w.length)) + "ch" } : undefined, children: _jsx("span", { className: mode === "board" ? "flex gap-0.5" : mode === "box" ? "motion-safe:animate-[vui-slide_360ms_ease-out]" : "motion-safe:animate-[vui-turn_380ms_ease-out]", children: mode === "board" ? Array.from(word).map((char, i) => _jsx("span", { style: { animationDelay: i * 35 + "ms" }, className: "rounded-sm bg-primary px-1 font-mono text-primary-foreground motion-safe:animate-[vui-turn_350ms_ease-out_both]", children: char }, i)) : word }, word) });
}
export function FlipWords(props) { return _jsx(WordCycle, { ...props, mode: "slide" }); }
export function BoxedWordFlip(props) { return _jsx(WordCycle, { ...props, mode: "box" }); }
export function StableWordFlip(props) { return _jsx(WordCycle, { ...props, mode: "layout" }); }
export function SplitFlapText(props) { return _jsx(WordCycle, { ...props, mode: "board" }); }
export function TypewriterText({ text, delay = 65 }) {
    const letters = Array.from(text), index = useFrame(letters.length, delay, false);
    return _jsx("span", { "aria-label": text, className: "font-mono", children: _jsxs("span", { "aria-hidden": "true", children: [letters.slice(0, index).join(""), _jsx("span", { className: "motion-safe:animate-pulse", children: "\u258E" })] }) });
}
export function TerminalPlayback({ lines, delay = 600 }) {
    const step = useFrame(lines.length, delay, false);
    return _jsx("pre", { "aria-label": "Terminal transcript", className: "min-h-24 overflow-auto rounded-xl bg-slate-950 p-4 text-emerald-300", children: _jsx("code", { children: lines.slice(0, step).join("\n") }) });
}
export function DecodingText({ text }) {
    const chars = Array.from(text), step = useFrame(chars.length, 60, false);
    return _jsx("span", { "aria-label": text, className: "font-mono", children: _jsx("span", { "aria-hidden": "true", children: chars.map((c, i) => i < step || c === " " ? c : String.fromCharCode(65 + (i * 13 + step * 7) % 26)).join("") }) });
}
export function WordReveal({ text }) {
    return _jsx("span", { "aria-label": text, children: text.split(" ").map((word, i) => _jsxs("span", { "aria-hidden": "true", style: { animationDelay: i * 90 + "ms" }, className: "inline-block whitespace-pre motion-safe:animate-[vui-reveal_400ms_ease-out_both]", children: [word, " "] }, i)) });
}
export function SpectrumLetters({ text }) {
    return _jsx("span", { "aria-label": text, children: Array.from(text).map((char, i) => _jsx("span", { "aria-hidden": "true", style: { color: `hsl(${i * 47 % 360} 74% 45%)`, animationDelay: -i * 120 + "ms" }, className: "motion-safe:animate-[vui-hue_7s_linear_infinite]", children: char }, i)) });
}
export function ShimmerText({ text }) {
    return _jsx("span", { className: "bg-linear-to-r from-foreground via-muted-foreground to-foreground bg-[length:250%_100%] bg-clip-text text-transparent motion-safe:animate-[vui-shimmer_2s_linear_infinite]", children: text });
}
export function UnderlinedText({ text }) { return _jsx("span", { className: "underline decoration-wavy decoration-2 underline-offset-4", children: text }); }
export function HighlightText({ text }) { return _jsx("mark", { className: "rounded-sm bg-amber-200 px-1 text-neutral-950 motion-safe:animate-[vui-highlight_600ms_ease-out]", children: text }); }
export function AnnotatedText({ text, label }) {
    return _jsxs("span", { className: "relative inline-block rounded-sm border border-current px-2 py-1", children: [_jsxs("span", { className: "absolute top-full left-3/4 whitespace-nowrap text-xs motion-safe:animate-[vui-slide_400ms_ease-out]", children: ["\u2196 ", label] }), text] });
}
export function CursorText({ text }) {
    const [x, set] = useState(0);
    return _jsx("span", { onPointerMove: e => { const r = e.currentTarget.getBoundingClientRect(); set(100 * (e.clientX - r.left) / r.width); }, style: { backgroundImage: `radial-gradient(circle at ${x}% 50%,#10b981, var(--vui-foreground) 40%)` }, className: "inline-block bg-clip-text text-3xl font-semibold text-transparent", children: text });
}
export function TextComparison({ before, after }) {
    const [amount, set] = useState(50);
    return _jsxs("div", { className: "grid max-w-md gap-3", children: [_jsxs("div", { className: "relative overflow-hidden rounded-lg border bg-muted p-4 text-xl", children: [before, _jsx("div", { className: "absolute inset-0 bg-primary p-4 text-primary-foreground", style: { clipPath: `inset(0 ${100 - amount}% 0 0)` }, children: after })] }), _jsx("input", { type: "range", "aria-label": "Reveal second text", value: amount, onChange: e => set(+e.target.value) })] });
}
export function HoverCover({ children }) {
    return _jsx("span", { className: "relative inline-block overflow-hidden rounded-sm bg-muted px-2 align-middle before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-emerald-400/40 before:to-transparent motion-safe:hover:before:animate-[vui-sweep_600ms_linear_infinite]", children: children });
}
export function CanvasHeading({ text, color = "#15976d" }) {
    const canvas = useRef(null);
    useEffect(() => { const el = canvas.current, ctx = el.getContext("2d"); if (!ctx)
        return; ctx.clearRect(0, 0, 900, 160); ctx.font = "bold 105px sans-serif"; ctx.fillStyle = color; ctx.textAlign = "center"; ctx.fillText(text, 450, 117, 860); }, [text, color]);
    return _jsx("canvas", { ref: canvas, "aria-label": text, role: "img", width: 900, height: 160, className: "w-full max-w-lg", children: text });
}
export function PromptInput({ placeholders, onSubmit }) {
    const index = useFrame(placeholders.length, 2600, true), [value, set] = useState(""), [last, show] = useState("");
    return _jsxs("form", { className: "relative flex gap-2", onSubmit: e => { e.preventDefault(); if (!value.trim())
            return; onSubmit(value); show(value); set(""); }, children: [_jsx("input", { className: "min-w-0 flex-1 rounded-md border p-2", "aria-label": "Prompt", value: value, onChange: e => { show(""); set(e.target.value); }, placeholder: placeholders[index] }), _jsx(Button, { children: "Send" }), last && _jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute top-2 left-2 max-w-[65%] truncate opacity-0 motion-safe:animate-[vui-vanish_450ms_ease-out]", children: last })] });
}
export function FluidSearch({ label, onSearch }) {
    const [open, set] = useState(false);
    return _jsxs("form", { className: "flex items-center rounded-full bg-muted p-1 focus-within:ring-2", onSubmit: e => { e.preventDefault(); onSearch(String(new FormData(e.currentTarget).get("q") ?? "")); }, children: [_jsx("input", { className: "rounded-full bg-background motion-safe:transition-all " + (open ? "w-48 max-w-[60vw] px-3 py-2" : "w-0"), disabled: !open, "aria-label": label, required: true, name: "q", onKeyDown: e => { if (e.key === "Escape")
                    set(false); } }), open ? _jsx(Button, { className: "rounded-full", children: "Search" }, "submit") : _jsx(Button, { type: "button", className: "rounded-full", onClick: e => { e.preventDefault(); const input = e.currentTarget.form?.querySelector("input"); set(true); requestAnimationFrame(() => input?.focus()); }, children: "Open search" }, "open")] });
}
export function StepLoader({ steps, interval = 1600 }) {
    const index = useFrame(Math.max(steps.length - 1, 0), interval, false);
    return _jsx("ol", { "aria-label": "Progress", className: "grid gap-2", children: steps.map((step, i) => _jsxs("li", { "aria-current": index === i ? "step" : undefined, className: index < i ? "text-muted-foreground" : "font-medium", children: [i < index ? "✓ " : i === index ? "→ " : "", step] }, i)) });
}
export function KeyDisplay({ keys, onKey }) {
    const [pressed, set] = useState("");
    useEffect(() => { function down(e) { if (keys.includes(e.key))
        set(e.key); } function clear() { set(""); } window.addEventListener("keydown", down); window.addEventListener("keyup", clear); window.addEventListener("blur", clear); return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", clear); window.removeEventListener("blur", clear); }; }, [keys]);
    return _jsx("div", { className: "flex flex-wrap gap-1", children: keys.map(k => _jsx(Button, { variant: pressed === k ? "default" : "outline", onClick: () => onKey?.(k), className: "font-mono active:translate-y-0.5", children: k }, k)) });
}
