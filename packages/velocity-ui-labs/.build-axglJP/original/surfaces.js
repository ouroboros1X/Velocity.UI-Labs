"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useState } from "react";
import { AlertCircle, Check, ChevronRight, Circle, Clock, LoaderCircle, X } from "lucide-react";
import { Button } from "../button.js";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../accordion.js";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../dialog.js";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "../drawer.js";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../dropdown-menu.js";
import { cn } from "../utils.js";
export function DisclosureAccordion({ items, variant = "line", indicator = "chevron", defaultOpen }) {
    return _jsx(Accordion, { type: "single", collapsible: true, defaultValue: defaultOpen, className: "w-full space-y-1", children: items.map(item => _jsxs(AccordionItem, { value: item.id, disabled: item.disabled, className: cn(variant === "card" && "rounded-lg border px-3 last:border-b", variant === "filled" && "rounded-lg border-0 bg-muted px-3", variant === "ghost" && "border-0"), children: [_jsx(AccordionTrigger, { className: indicator === "plus" ? "[&>svg]:hidden after:content-['+'] data-[state=open]:after:content-['−']" : undefined, children: item.title }), _jsx(AccordionContent, { children: item.content })] }, item.id)) });
}
const statuses = {
    pending: [Clock, "Pending"], failed: [AlertCircle, "Failed"], success: [Check, "Success"], "in-progress": [LoaderCircle, "In progress"],
    "in-review": [Circle, "In review"], submitted: [Check, "Submitted"], expired: [Clock, "Expired"],
};
export function StatusBadge({ status, label }) {
    const [Icon, fallback] = statuses[status];
    return _jsxs("span", { className: cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", status === "success" && "border-green-600/30 text-green-700 dark:text-green-300", status === "failed" && "border-red-600/30 text-red-700 dark:text-red-300", status === "pending" && "border-amber-600/30 text-amber-800 dark:text-amber-300"), children: [_jsx(Icon, { "aria-hidden": "true", className: cn("size-3.5", status === "in-progress" && "motion-safe:animate-spin") }), label ?? fallback] });
}
export function LoadingSpinner({ size = "medium", show = true, label = "Loading", children }) {
    return show ? _jsxs("span", { className: "inline-flex items-center gap-2", role: "status", "aria-label": label, children: [_jsx(LoaderCircle, { "aria-hidden": "true", className: cn("motion-safe:animate-spin", { small: "size-4", medium: "size-6", large: "size-9" }[size]) }), children] }) : null;
}
export function AnimatedAlert({ title, children, tone = "info", onDismiss }) {
    const [dismissed, setDismissed] = useState(false);
    if (dismissed)
        return null;
    const Icon = tone === "success" ? Check : AlertCircle;
    return _jsxs("div", { role: tone === "error" ? "alert" : "status", className: "relative flex gap-3 rounded-lg border bg-background p-4 text-foreground motion-safe:animate-[vui-reveal_220ms_ease-out]", children: [_jsx(Icon, { "aria-hidden": "true", className: cn("size-5 shrink-0", tone === "error" && "text-destructive", tone === "success" && "text-green-600", tone === "warning" && "text-amber-600") }), _jsxs("div", { className: "grow", children: [_jsx("strong", { children: title }), _jsx("div", { className: "text-sm text-muted-foreground", children: children })] }), onDismiss && _jsx(Button, { size: "icon-xs", variant: "ghost", "aria-label": "Dismiss alert", onClick: () => { setDismissed(true); onDismiss(); }, children: _jsx(X, {}) })] });
}
export function ActionButton({ appearance = "primary", busy = false, busyLabel = "Working", icon, children, disabled, className, ...props }) {
    return _jsx(Button, { ...props, type: props.type ?? "button", variant: appearance === "gradient" || appearance === "primary" ? "default" : appearance, disabled: disabled || busy, "aria-busy": busy || undefined, className: cn(appearance === "gradient" && "bg-linear-to-r from-slate-900 to-slate-600 text-white", className), children: busy ? _jsxs(_Fragment, { children: [_jsx(LoaderCircle, { className: "motion-safe:animate-spin" }), busyLabel] }) : _jsxs(_Fragment, { children: [icon, children] }) });
}
export function AnimatedDrawerPanel({ title, description, trigger = "Open panel", children, side = "bottom" }) {
    return _jsxs(Drawer, { direction: side, children: [_jsx(DrawerTrigger, { asChild: true, children: _jsx(Button, { variant: "outline", children: trigger }) }), _jsx(DrawerContent, { className: "bg-background text-foreground motion-reduce:transition-none", children: _jsxs("div", { className: "mx-auto grid max-h-[80dvh] w-full max-w-lg gap-3 overflow-auto p-6", children: [_jsx(DrawerTitle, { children: title }), _jsx(DrawerDescription, { children: description }), children] }) })] });
}
export function ProfileMenu({ name, detail, avatar, actions }) {
    return _jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", "aria-label": `Open profile for ${name}`, children: [avatar ? _jsx("img", { src: avatar, alt: "", className: "size-6 rounded-full object-cover" }) : _jsx("span", { className: "grid size-6 place-items-center rounded-full bg-muted", "aria-hidden": "true", children: name.trim().slice(0, 1) }), name] }) }), _jsxs(DropdownMenuContent, { align: "start", className: "min-w-44", children: [detail && _jsx("p", { className: "px-2 py-1 text-xs text-muted-foreground", children: detail }), actions.map(action => _jsx(DropdownMenuItem, { disabled: action.disabled, onSelect: action.onSelect, children: action.label }, action.id))] })] });
}
export function ImageLightbox({ images, title = "Image gallery" }) {
    const [index, setIndex] = useState(0);
    const [zoom, setZoom] = useState(false);
    if (images.length === 0)
        return null;
    const current = Math.min(index, images.length - 1);
    const image = images[current];
    const select = (next) => { setIndex(next); setZoom(false); };
    return _jsxs(Dialog, { onOpenChange: open => { if (!open)
            setZoom(false); }, children: [_jsx("div", { className: "flex flex-wrap gap-2", children: images.map((item, index) => _jsx(DialogTrigger, { asChild: true, children: _jsx("button", { type: "button", className: "overflow-hidden rounded-lg border focus-visible:ring-2 focus-visible:ring-ring", onClick: () => select(index), "aria-label": `Open ${item.alt}`, children: _jsx("img", { ...item, className: "aspect-square size-24 object-cover" }) }) }, item.src + index)) }), _jsxs(DialogContent, { className: "max-w-[calc(100%-2rem)] bg-background text-foreground sm:max-w-2xl", onKeyDown: event => {
                    if (event.key === "ArrowLeft" && current > 0)
                        select(current - 1);
                    if (event.key === "ArrowRight" && current < images.length - 1)
                        select(current + 1);
                }, children: [_jsx(DialogTitle, { children: title }), _jsxs(DialogDescription, { children: [image.alt, " \u00B7 ", current + 1, " of ", images.length] }), _jsx("div", { className: "max-h-[55dvh] overflow-auto rounded-md bg-muted", children: _jsx("img", { ...image, className: zoom ? "h-auto w-[175%] max-w-none" : "mx-auto max-h-[55dvh] w-full object-contain" }) }), _jsxs("div", { className: "flex flex-wrap gap-2", children: [_jsx(Button, { variant: "outline", onClick: () => setZoom(!zoom), "aria-pressed": zoom, children: zoom ? "Zoom out" : "Zoom in" }), _jsx(Button, { variant: "outline", disabled: current === 0, onClick: () => select(current - 1), children: "Previous image" }), _jsx(Button, { variant: "outline", disabled: current === images.length - 1, onClick: () => select(current + 1), children: "Next image" })] })] })] });
}
export function CyclingCardDeck({ cards, label = "Card deck", onCardChange }) {
    const [step, setStep] = useState(0);
    if (!cards.length)
        return null;
    const active = step % cards.length;
    return _jsxs("button", { type: "button", "aria-label": label, disabled: cards.length === 1, onClick: () => {
            const next = (active + 1) % cards.length;
            setStep(next);
            onCardChange?.(cards[next].id);
        }, className: "relative block min-h-44 w-full max-w-80 cursor-pointer rounded-xl text-left focus-visible:ring-2 focus-visible:ring-ring", children: [cards.slice(0, 3).map((_, offset) => {
                const card = cards[(active + offset) % cards.length];
                return _jsxs("span", { "aria-hidden": offset > 0, style: { inset: `${offset * 7}px ${offset * 5}px ${(2 - offset) * 9}px`, zIndex: 3 - offset }, className: "absolute grid content-center gap-2 overflow-hidden rounded-xl border bg-background p-4 text-foreground shadow-sm motion-safe:transition-all", children: [card.artwork, _jsx("strong", { children: card.title }), _jsx("span", { className: "text-sm text-muted-foreground", children: card.detail })] }, card.id);
            }), _jsx("span", { role: "status", className: "sr-only", children: cards[active].title })] });
}
export function AnimatedLineChart({ values, label, color = "currentColor" }) {
    const id = useId();
    const series = values.filter(Number.isFinite);
    const min = Math.min(...series), span = Math.max(...series) - min || 1;
    const points = series.map((value, index) => [12 + index * 296 / Math.max(1, series.length - 1), 86 - (value - min) * 67 / span]);
    const line = points.map((point, index) => `${index ? "L" : "M"}${point.join(" ")}`).join(" ");
    return _jsxs("figure", { className: "w-full max-w-sm rounded-xl border bg-background p-4 text-foreground", children: [_jsx("figcaption", { className: "mb-2 font-medium", children: label }), points.length ? _jsxs("svg", { role: "img", "aria-label": `${label}: ${series.join(", ")}`, viewBox: "0 0 320 104", className: "w-full", children: [_jsx("defs", { children: _jsxs("linearGradient", { id: id, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { stopColor: color, stopOpacity: ".24" }), _jsx("stop", { offset: "1", stopColor: color, stopOpacity: "0" })] }) }), _jsx("path", { d: `${line} L ${points.at(-1)[0]} 98 L 12 98 Z`, fill: `url(#${id})` }), _jsx("path", { d: line, fill: "none", stroke: color, strokeWidth: "2.5", pathLength: "1", className: "motion-safe:animate-[vui-chart-draw_650ms_ease-out]" }), points.map(([x, y], index) => _jsx("circle", { cx: x, cy: y, r: "3", fill: color, children: _jsx("title", { children: series[index] }) }, index))] }) : _jsx("p", { className: "text-sm text-muted-foreground", children: "No data" })] });
}
export function EventBadge3D({ event, name, role, number, onFlip }) {
    const [back, setBack] = useState(false);
    const [angle, setAngle] = useState([0, 0]);
    const id = useId();
    function tilt(e) {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const rect = e.currentTarget.getBoundingClientRect();
        setAngle([(0.5 - (e.clientY - rect.top) / rect.height) * 22, ((e.clientX - rect.left) / rect.width - 0.5) * 24]);
    }
    return _jsxs("button", { type: "button", "aria-label": "Flip event badge", "aria-pressed": back, "aria-describedby": id, onPointerMove: tilt, onPointerLeave: () => setAngle([0, 0]), onClick: () => { setBack(!back); onFlip?.(!back); }, className: "grid w-52 cursor-pointer place-items-center rounded-xl p-2 focus-visible:ring-2 focus-visible:ring-ring [perspective:720px]", children: [_jsxs("span", { "aria-hidden": "true", className: "relative block aspect-[3/4] w-full motion-safe:transition-transform [transform-style:preserve-3d]", style: { transform: `rotateX(${angle[0]}deg) rotateY(${angle[1] + (back ? 180 : 0)}deg)` }, children: [_jsxs("span", { className: "absolute inset-0 flex flex-col justify-between rounded-xl border bg-background p-4 text-left shadow-md [backface-visibility:hidden]", children: [_jsx("span", { className: "text-xs uppercase tracking-wider", children: event }), _jsxs("span", { children: [_jsx("strong", { className: "block text-lg", children: name }), role] })] }), _jsx("span", { className: "absolute inset-0 grid place-content-center rounded-xl border bg-muted p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]", children: number ?? event })] }), _jsx("span", { id: id, className: "sr-only", children: back ? number ?? event : [event, name, role].filter(Boolean).join(", ") })] });
}
export function FeatureCard({ title, description, media, children, action, variant = "default" }) {
    return _jsxs("article", { className: cn("grid min-w-0 gap-3 rounded-xl border p-4 text-foreground", variant === "muted" ? "bg-muted" : variant === "outline" ? "bg-transparent" : "bg-background"), children: [media && _jsx("div", { className: "overflow-hidden rounded-lg", children: media }), _jsxs("header", { children: [_jsx("h3", { className: "font-semibold", children: title }), description && _jsx("p", { className: "text-sm text-muted-foreground", children: description })] }), children, action && _jsx("footer", { className: "mt-1", children: action })] });
}
export function CardCollection({ cards }) {
    return _jsx("div", { className: "grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3", children: cards.map(({ id, ...card }) => _jsx(FeatureCard, { ...card }, id)) });
}
export function CardActionLink({ href, children }) {
    return _jsx(Button, { variant: "outline", asChild: true, children: _jsxs("a", { href: href, children: [children, _jsx(ChevronRight, { "aria-hidden": "true" })] }) });
}
