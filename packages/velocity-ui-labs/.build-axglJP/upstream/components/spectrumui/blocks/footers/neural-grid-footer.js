// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from "../../../../lib/utils.js";
import { FooterBar } from "./footer-kit.js";
const KEYFRAMES = `
@keyframes su-node-drift { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
@keyframes su-edge-flow { to { stroke-dashoffset: -24 } }
`;
const WIDTH = 1000;
const DEFAULT_RATIO = 0.4;
/**
 * Deterministic pseudo-random in [0, 1).
 *
 * Rounded to six places on purpose: `Math.sin` is only required to be
 * *approximately* correct, so Node and the browser disagree in the last couple
 * of bits. Unrounded, that reaches the DOM as `cy="316.217558184359"` against
 * `cy="316.21755818425714"` and React throws a hydration mismatch on every
 * node in the lattice.
 */
function seeded(index) {
    const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
    return Math.round((value - Math.floor(value)) * 1e6) / 1e6;
}
function buildNodes(variant) {
    if (variant === 'Constellation') {
        return Array.from({ length: 54 }, (_, index) => ({
            id: index,
            nx: 0.02 + seeded(index) * 0.96,
            ny: 0.06 + seeded(index + 500) * 0.88,
        }));
    }
    const columns = 14;
    const rows = 7;
    return Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        return {
            id: index,
            nx: (column + 0.5) / columns + (seeded(index) - 0.5) * 0.03,
            ny: (row + 0.5) / rows + (seeded(index + 900) - 0.5) * 0.035,
        };
    });
}
function buildEdges(nodes, height, maxDistance) {
    const edges = [];
    for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
            const dx = (nodes[i].nx - nodes[j].nx) * WIDTH;
            const dy = (nodes[i].ny - nodes[j].ny) * height;
            if (Math.hypot(dx, dy) <= maxDistance)
                edges.push({ from: i, to: j });
        }
    }
    return edges;
}
function Lattice({ nodes, edges, height, bright, }) {
    return (_jsxs("svg", { "aria-hidden": true, viewBox: `0 0 ${WIDTH} ${height}`, preserveAspectRatio: "none", className: "h-full w-full", children: [_jsx("g", { stroke: bright ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.075)', strokeWidth: bright ? 1 : 0.7, children: edges.map((edge, index) => (_jsx("line", { x1: nodes[edge.from].nx * WIDTH, y1: nodes[edge.from].ny * height, x2: nodes[edge.to].nx * WIDTH, y2: nodes[edge.to].ny * height, strokeDasharray: bright ? '3 5' : undefined, className: bright
                        ? 'animate-[su-edge-flow_1.6s_linear_infinite] motion-reduce:animate-none'
                        : undefined }, index))) }), _jsx("g", { fill: bright ? '#ffffff' : 'rgba(255,255,255,0.24)', children: nodes.map((node, index) => (_jsx("circle", { cx: node.nx * WIDTH, cy: node.ny * height, r: bright ? 2.4 : 1.5, className: "animate-[su-node-drift_5s_ease-in-out_infinite] motion-reduce:animate-none", style: { animationDelay: `${(index % 11) * 180}ms` } }, node.id))) })] }));
}
export function NeuralGridFooter({ socials, brand, headline = 'Every request routed, every token accounted for.', groups = [], legal, copyright, radius = 190, variant = 'Lattice', className, }) {
    const stage = useRef(null);
    const lit = useRef(null);
    const frame = useRef(null);
    const [ratio, setRatio] = useState(DEFAULT_RATIO);
    useEffect(() => {
        const node = stage.current;
        if (!node || typeof ResizeObserver === 'undefined')
            return;
        const observer = new ResizeObserver((entries) => {
            const box = entries[0]?.contentRect;
            if (!box || box.width === 0)
                return;
            setRatio(Math.round((box.height / box.width) * 50) / 50);
        });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);
    const height = WIDTH * ratio;
    const nodes = useMemo(() => buildNodes(variant), [variant]);
    const edges = useMemo(() => buildEdges(nodes, height, variant === 'Constellation' ? 150 : 120), [height, nodes, variant]);
    const onPointerMove = useCallback((event) => {
        const clientX = event.clientX;
        const clientY = event.clientY;
        if (frame.current !== null)
            return;
        frame.current = requestAnimationFrame(() => {
            frame.current = null;
            const box = stage.current?.getBoundingClientRect();
            const layer = lit.current;
            if (!box || !layer)
                return;
            const mask = `radial-gradient(${radius}px circle at ${clientX - box.left}px ${clientY - box.top}px, #000 0%, rgba(0,0,0,0.5) 50%, transparent 78%)`;
            layer.style.opacity = '1';
            layer.style.webkitMaskImage = mask;
            layer.style.maskImage = mask;
        });
    }, [radius]);
    const onPointerLeave = useCallback(() => {
        if (lit.current)
            lit.current.style.opacity = '0';
    }, []);
    return (_jsxs("footer", { className: cn('w-full border-t border-white/[0.07] bg-[#08080A] text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { ref: stage, onPointerMove: onPointerMove, onPointerLeave: onPointerLeave, className: "relative isolate overflow-hidden", children: [_jsx("div", { "aria-hidden": true, className: "absolute inset-0 -z-10", children: _jsx(Lattice, { nodes: nodes, edges: edges, height: height, bright: false }) }), _jsx("div", { ref: lit, "aria-hidden": true, className: "absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 ease-out motion-reduce:transition-none", children: _jsx(Lattice, { nodes: nodes, edges: edges, height: height, bright: true }) }), _jsx("div", { "aria-hidden": true, className: "absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_20%_30%,#08080A_18%,rgba(8,8,10,0.72)_46%,transparent_78%)]" }), _jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 py-14", children: [_jsx("p", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-400", children: brand }), _jsx("h2", { className: "mt-3 max-w-[22ch] text-balance text-[clamp(22px,3.2vw,34px)] font-semibold leading-[1.15] tracking-[-0.9px]", children: headline }), groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "text-[13px] font-medium text-neutral-50", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-400 transition-colors duration-150 hover:text-neutral-50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-500", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: legal, socials: socials, tone: "dark", className: "mt-10" })] })] })] }));
}
export default NeuralGridFooter;
