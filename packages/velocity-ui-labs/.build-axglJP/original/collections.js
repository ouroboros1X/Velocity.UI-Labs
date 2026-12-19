"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../button.js";
import { Calendar } from "../calendar.js";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../tabs.js";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "../tooltip.js";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "../dialog.js";
import { cn } from "../utils.js";
import { DataGrid } from "./controls.js";
import { ToastStack } from "./workflows.js";
const outline = "rounded-lg border bg-background p-4 text-foreground";
const focus = "rounded-md px-3 py-2 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";
export function RangeCalendar({ label, defaultRange, onRangeChange }) {
    const [range, set] = useState(defaultRange);
    return _jsx(Calendar, { mode: "range", "aria-label": label, selected: range, defaultMonth: defaultRange?.from, onSelect: value => { set(value); onRangeChange?.(value); } });
}
export function FilterableDataTable({ rows, columns, getRowId, searchText, label, pageSize = 10 }) {
    const [query, search] = useState(""), [page, go] = useState(0), [selected, select] = useState([]), [hidden, hide] = useState([]);
    const filtered = rows.filter(row => searchText(row).toLowerCase().includes(query.toLowerCase()));
    const size = Math.max(1, Math.floor(pageSize)), last = Math.max(0, Math.ceil(filtered.length / size) - 1), current = Math.min(page, last);
    return _jsxs("section", { className: "grid gap-3", children: [_jsx("input", { type: "search", "aria-label": "Filter " + label, className: "rounded-md border px-3 py-2", value: query, onChange: e => { search(e.target.value); go(0); } }), _jsxs("details", { children: [_jsx("summary", { children: "Columns" }), columns.map(c => _jsxs("label", { className: "mr-3", children: [_jsx("input", { type: "checkbox", disabled: !hidden.includes(c.id) && columns.length === hidden.length + 1, checked: !hidden.includes(c.id), onChange: e => hide(e.target.checked ? hidden.filter(x => x !== c.id) : [...hidden, c.id]) }), c.header] }, c.id))] }), _jsx(DataGrid, { label: label, rows: filtered.slice(current * size, (current + 1) * size), columns: columns.filter(c => !hidden.includes(c.id)), getRowId: getRowId, selectable: true, selectedIds: selected, onSelectionChange: select }), _jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsxs("span", { role: "status", children: [selected.length, " selected \u00B7 ", filtered.length, " results"] }), _jsx(Button, { disabled: !current, onClick: () => go(current - 1), children: "Previous" }), _jsx(Button, { disabled: current >= last, onClick: () => go(current + 1), children: "Next" })] })] });
}
export function SlidingTabs({ items, label }) {
    return _jsxs(Tabs, { defaultValue: items[0]?.id, children: [_jsx(TabsList, { "aria-label": label, children: items.map(item => _jsx(TabsTrigger, { value: item.id, children: item.title }, item.id)) }), items.map(item => _jsx(TabsContent, { className: cn(outline, "motion-safe:animate-[vui-reveal_200ms_ease-out]"), value: item.id, children: item.content }, item.id))] });
}
export function AvatarTooltips({ items, label }) {
    return _jsx(TooltipProvider, { children: _jsx("div", { role: "group", "aria-label": label, className: "flex -space-x-2", children: items.map(item => _jsxs(Tooltip, { children: [_jsx(TooltipTrigger, { "aria-label": item.title, className: "relative grid size-11 place-items-center rounded-full border-2 border-background bg-muted hover:z-10 focus-visible:z-10 motion-safe:transition-transform motion-safe:hover:-translate-y-1", children: item.image ? _jsx("img", { className: "size-full rounded-full object-cover", src: item.image, alt: "" }) : item.title.slice(0, 1) }), _jsxs(TooltipContent, { children: [_jsx("strong", { children: item.title }), _jsx("div", { children: item.content })] })] }, item.id)) }) });
}
export function TooltipCard({ title, children, trigger }) {
    return _jsx(TooltipProvider, { children: _jsxs(Tooltip, { children: [_jsx(TooltipTrigger, { className: focus, children: trigger }), _jsxs(TooltipContent, { className: "max-w-xs p-3", children: [_jsx("strong", { children: title }), _jsx("div", { children: children })] })] }) });
}
export function AnimatedModal({ title, description, children, trigger }) {
    return _jsxs(Dialog, { children: [_jsx(DialogTrigger, { asChild: true, children: _jsx(Button, { children: trigger }) }), _jsxs(DialogContent, { className: "bg-background text-foreground motion-safe:animate-[vui-modal_180ms_ease-out] motion-reduce:animate-none", children: [_jsx(DialogTitle, { children: title }), _jsx(DialogDescription, { children: description }), children] })] });
}
export function ExpandableCards({ items, label }) {
    return _jsx("section", { "aria-label": label, className: "grid gap-3 sm:grid-cols-2", children: items.map(item => _jsxs("details", { className: outline, children: [_jsxs("summary", { className: "cursor-pointer font-medium", children: [item.image && _jsx("img", { src: item.image, alt: "", className: "mb-2 aspect-video w-full rounded-lg object-cover" }), item.title] }), _jsx("div", { className: "pt-3", children: item.content })] }, item.id)) });
}
export function SlideCarousel({ items, label, loop = false }) {
    const [step, set] = useState(0);
    const current = Math.min(step, items.length - 1);
    if (!items.length)
        return null;
    const item = items[current];
    const move = (delta) => set(loop ? (current + delta + items.length) % items.length : Math.min(items.length - 1, Math.max(0, current + delta)));
    return _jsxs("section", { "aria-label": label, "aria-roledescription": "carousel", tabIndex: 0, className: outline, onKeyDown: e => { if (e.key === "ArrowRight")
            move(1); if (e.key === "ArrowLeft")
            move(-1); }, children: [_jsxs("div", { "aria-live": "polite", className: "min-h-24 motion-safe:animate-[vui-reveal_200ms_ease-out]", children: [item.image && _jsx("img", { src: item.image, alt: "", className: "max-h-64 w-full object-cover" }), _jsx("h3", { children: item.title }), item.content] }, item.id), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Button, { disabled: !loop && current === 0, onClick: () => move(-1), children: "Previous slide" }), current + 1, " / ", items.length, _jsx(Button, { disabled: !loop && current === items.length - 1, onClick: () => move(1), children: "Next slide" })] })] });
}
export function StoryRail({ items, label }) {
    const rail = useRef(null);
    return _jsxs("section", { "aria-label": label, children: [_jsx("div", { className: "mb-2 flex gap-2", children: [-1, 1].map(direction => _jsx(Button, { variant: "outline", onClick: () => rail.current?.scrollBy({ left: direction * 260, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }), children: direction === 1 ? "Forward" : "Back" }, direction)) }), _jsx("div", { ref: rail, className: "flex snap-x gap-3 overflow-auto", children: items.map(item => _jsxs(Dialog, { children: [_jsxs(DialogTrigger, { className: "min-h-44 min-w-60 snap-start rounded-xl border bg-muted p-3", children: [item.image && _jsx("img", { src: item.image, className: "aspect-video w-60 object-cover", alt: "" }), item.title] }), _jsxs(DialogContent, { children: [_jsx(DialogTitle, { children: item.title }), _jsx(DialogDescription, { children: label }), item.content] })] }, item.id)) })] });
}
export function AsyncActionButton({ action, children, disabled }) {
    const [state, set] = useState("idle");
    return _jsx(Button, { type: "button", disabled: disabled || state === "pending", "aria-live": "polite", onClick: async () => { set("pending"); try {
            await action();
            set("success");
        }
        catch {
            set("error");
        } }, children: state === "idle" ? children : state === "success" ? "Done" : state === "pending" ? "Working…" : "Retry" });
}
export function ButtonPalette({ actions }) {
    return _jsx("div", { className: "flex flex-wrap gap-2", children: actions.map(a => _jsx(Button, { type: "button", variant: a.style === "soft" ? "secondary" : a.style === "outline" ? "outline" : "default", className: a.style === "rounded" ? "rounded-full" : undefined, onClick: a.onClick, disabled: a.disabled, children: a.label }, a.id)) });
}
export function RegistrationForm({ onRegister }) {
    const [busy, set] = useState(false), [message, show] = useState("");
    return _jsxs("form", { "aria-label": "Registration", className: cn(outline, "grid gap-3"), onSubmit: async (e) => { e.preventDefault(); const data = new FormData(e.currentTarget); set(true); show(""); try {
            await onRegister({ name: String(data.get("name")), email: String(data.get("email")), password: String(data.get("password")) });
            show("Registration submitted");
        }
        catch {
            show("Registration failed");
        }
        finally {
            set(false);
        } }, children: [["name", "email", "password"].map(name => _jsxs("label", { className: "grid gap-1 capitalize", children: [name, _jsx("input", { required: true, name: name, autoComplete: name === "password" ? "new-password" : name, minLength: name === "password" ? 8 : 1, type: name === "name" ? "text" : name, className: "rounded-md border p-2" })] }, name)), _jsx(Button, { disabled: busy, children: "Create account" }), _jsx("output", { children: message })] });
}
export function OrbitLoader({ label = "Loading" }) {
    return _jsx("span", { role: "status", "aria-label": label, className: "inline-block size-9 rounded-full border-2 border-muted border-t-foreground motion-safe:animate-spin", children: _jsx("span", { className: "block size-2 rounded-full bg-foreground" }) });
}
export function ToastAction({ label, message, duration = 5000 }) {
    const [count, show] = useState(0);
    return _jsxs("div", { className: "grid gap-3", children: [_jsx(Button, { onClick: () => show(count + 1), children: label }), count > 0 && _jsx(ToastStack, { initialToasts: [{ id: String(count), title: message, duration }] }, count)] });
}
export function DropdownNavbar({ groups, label }) {
    const [active, set] = useState(-1);
    return _jsx("nav", { "aria-label": label, className: "flex flex-wrap gap-2", onKeyDown: e => { if (e.key === "Escape")
            set(-1); }, onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget))
            set(-1); }, children: groups.map((group, i) => _jsxs("div", { className: "relative", children: [_jsx("button", { type: "button", "aria-expanded": active === i, onClick: () => set(i === active ? -1 : i), className: focus, children: group.title }), active === i && _jsx("div", { className: cn(outline, "absolute left-0 top-full z-10 grid min-w-40"), children: group.links.map(link => _jsx("a", { className: focus, href: link.href, children: link.label }, link.href)) })] }, group.title)) });
}
function useScroll() {
    const [state, set] = useState({ compact: false, hidden: false });
    useEffect(() => { let last = window.scrollY; function update() { const y = window.scrollY; set({ compact: y > 48, hidden: y > 80 && y > last }); last = y; } window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
    return state;
}
function LinksList({ links }) { return _jsx(_Fragment, { children: links.map(link => _jsx("a", { className: focus, href: link.href, children: link.label }, link.href)) }); }
export function FloatingNavbar({ links, label }) {
    const { hidden } = useScroll();
    return _jsx("nav", { "aria-label": label, className: cn("fixed left-1/2 top-3 z-40 flex max-w-[95vw] -translate-x-1/2 overflow-auto rounded-full border bg-background px-2 shadow-sm focus-within:translate-y-0 motion-safe:transition-transform", hidden && "-translate-y-[150%]"), children: _jsx(LinksList, { links: links }) });
}
export function ResizableNavbar({ links, label }) {
    const { compact } = useScroll();
    const [open, set] = useState(false);
    return _jsxs("nav", { "aria-label": label, className: cn("sticky top-0 z-30 mx-auto bg-background motion-safe:transition-all", compact ? "max-w-2xl rounded-xl border p-1" : "max-w-6xl p-4"), children: [_jsx(Button, { className: "sm:hidden", "aria-expanded": open, onClick: () => set(!open), children: "Menu" }), _jsx("div", { className: cn("flex-wrap sm:flex", open ? "grid" : "hidden"), children: _jsx(LinksList, { links: links }) })] });
}
export function CollapsibleNavigation({ links, label }) {
    const [open, set] = useState(true);
    const id = useId();
    return _jsxs("aside", { className: cn(outline, open ? "w-60" : "w-fit"), children: [_jsx(Button, { "aria-expanded": open, "aria-controls": id, variant: "ghost", onClick: () => set(!open), children: open ? "Collapse" : "Expand" }), _jsx("nav", { "aria-label": label, id: id, hidden: !open, className: "grid", children: _jsx(LinksList, { links: links }) })] });
}
