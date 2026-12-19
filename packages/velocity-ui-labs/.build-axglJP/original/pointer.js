"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
function usePointer() {
    const [point, set] = useState({ x: 50, y: 50, active: false });
    function move(event) {
        const box = event.currentTarget.getBoundingClientRect();
        if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        set({ x: 100 * (event.clientX - box.left) / box.width, y: 100 * (event.clientY - box.top) / box.height, active: true });
    }
    return { point, set, events: { onPointerMove: move, onPointerLeave: () => set({ x: 50, y: 50, active: false }) } };
}
export function PerspectiveCard({ children, className = "", depth = 20 }) {
    const { point: { x, y }, events } = usePointer();
    return _jsx("div", { ...events, className: "rounded-xl border bg-background p-6 [transform-style:preserve-3d] motion-safe:transition-transform " + className, style: { transform: `perspective(720px) rotateX(${(50 - y) / 5}deg) rotateY(${(x - 50) / 5}deg)` }, children: _jsx("div", { style: { transform: `translateZ(${depth}px)` }, children: children }) });
}
export function WobblePanel({ children, className = "" }) {
    const { point: { x, y }, events } = usePointer();
    return _jsx("article", { ...events, style: { transform: `translate(${(x - 50) / 5}px,${(y - 50) / 5}px) rotate(${(x - 50) / 20}deg)` }, className: "rounded-xl border bg-muted p-6 motion-safe:transition-transform " + className, children: _jsx("div", { style: { transform: `translate(${(50 - x) / 9}px,${(50 - y) / 9}px)` }, children: children }) });
}
export function HolographicPass({ children, className = "" }) {
    const { point: { x }, events, set } = usePointer();
    return _jsxs("div", { className: "grid max-w-xs gap-3", children: [_jsx("div", { ...events, className: "rounded-xl border bg-slate-900 p-6 text-white " + className, style: { backgroundImage: "linear-gradient(110deg,transparent 25%,#06b6d455,#a78bfa88,#fb718555,transparent 75%)", backgroundSize: "250% 100%", backgroundPosition: x + "% 50%", transform: `perspective(650px) rotateY(${(x - 50) / 5}deg)` }, children: children }), _jsx("input", { "aria-label": "Reflection angle", type: "range", value: Math.round(x), onChange: e => set({ x: e.target.valueAsNumber, y: 50, active: true }) })] });
}
