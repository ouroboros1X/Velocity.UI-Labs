"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../button.js";
import { cn } from "../utils.js";
const field = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const panel = "grid w-full max-w-sm gap-3 rounded-xl border border-border bg-background p-5 text-foreground";
export function SignInCard({ title = "Sign in", onSubmit, providers = [], signUpHref }) {
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");
    async function submit(event) {
        event.preventDefault();
        if (busy)
            return;
        const data = new FormData(event.currentTarget);
        setMessage("");
        setBusy(true);
        try {
            await onSubmit({ email: String(data.get("email")), password: String(data.get("password")) });
        }
        catch {
            setMessage("Sign-in failed. Check your details and try again.");
        }
        finally {
            setBusy(false);
        }
    }
    return _jsxs("form", { className: panel, onSubmit: submit, "aria-label": title, children: [_jsx("h3", { className: "text-lg font-semibold", children: title }), _jsxs("label", { className: "grid gap-1 text-sm", children: ["Email", _jsx("input", { name: "email", type: "email", autoComplete: "username", required: true, className: field, disabled: busy })] }), _jsxs("label", { className: "grid gap-1 text-sm", children: ["Password", _jsx("input", { name: "password", type: "password", autoComplete: "current-password", required: true, className: field, disabled: busy })] }), _jsx(Button, { type: "submit", disabled: busy, children: busy ? "Signing in…" : title }), message && _jsx("p", { role: "alert", className: "text-sm text-destructive", children: message }), providers.map(provider => _jsx(Button, { type: "button", variant: "outline", onClick: provider.onSelect, disabled: busy, children: provider.label }, provider.id)), signUpHref && _jsx("a", { href: signUpHref, className: "text-sm underline", children: "Create an account" })] });
}
const ratings = [["😞", "Poor"], ["😐", "Fair"], ["🙂", "Good"], ["😄", "Excellent"]];
export function FeedbackCardForm({ question = "How was your experience?", onSubmit }) {
    const id = useId();
    const [rating, setRating] = useState(0);
    const [state, setState] = useState("ready");
    async function submit(event) {
        event.preventDefault();
        if (!rating || state === "sending")
            return;
        const data = new FormData(event.currentTarget);
        setState("sending");
        try {
            await onSubmit({ rating, comment: String(data.get("comment") ?? "") });
            setState("success");
        }
        catch {
            setState("error");
        }
    }
    return _jsxs("form", { "aria-label": question, onSubmit: submit, className: panel, children: [_jsxs("fieldset", { disabled: state === "sending" || state === "success", children: [_jsx("legend", { className: "mb-2 font-medium", children: question }), _jsx("div", { className: "flex gap-2", children: ratings.map(([emoji, label], index) => _jsxs("label", { className: "cursor-pointer", children: [_jsx("input", { type: "radio", name: id, checked: rating === index + 1, onChange: () => setRating(index + 1), className: "peer sr-only", "aria-label": label }), _jsx("span", { "aria-hidden": "true", className: "grid size-10 place-items-center rounded-md border peer-checked:bg-muted peer-focus-visible:ring-2 peer-focus-visible:ring-ring", children: emoji })] }, label)) }), rating > 0 && state !== "success" && _jsxs("div", { className: "mt-3 grid gap-2", children: [_jsxs("label", { className: "grid gap-1 text-sm", children: ["Comment ", _jsx("textarea", { name: "comment", rows: 3, className: field })] }), _jsx(Button, { type: "submit", children: state === "sending" ? "Sending…" : "Send feedback" })] })] }), state === "success" && _jsx("p", { role: "status", children: "Thanks for your feedback." }), state === "error" && _jsx("p", { role: "alert", children: "Feedback could not be sent. Try again." })] });
}
export function KanbanBoard({ initialColumns, columns, onMove, onAdd }) {
    const [local, setLocal] = useState(initialColumns ?? []);
    const [announcement, setAnnouncement] = useState("");
    const id = useId();
    const activeColumns = columns ?? local;
    function move(taskId, destination) {
        const source = activeColumns.find(column => column.tasks.some(task => task.id === taskId));
        const task = source?.tasks.find(item => item.id === taskId);
        if (!task || source?.id === destination.id)
            return;
        if (columns === undefined)
            setLocal(activeColumns.map(column => {
                if (column.id === destination.id)
                    return { ...column, tasks: [...column.tasks, task] };
                if (column.id === source?.id)
                    return { ...column, tasks: column.tasks.filter(task => task.id !== taskId) };
                return column;
            }));
        onMove?.(taskId, destination.id);
        setAnnouncement(`${task.title} moved to ${destination.title}`);
    }
    return _jsxs("section", { "aria-label": "Kanban board", className: "w-full", children: [_jsx("div", { className: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3", children: activeColumns.map((column, index) => _jsxs("section", { "aria-labelledby": `${id}-${index}`, className: "min-h-32 rounded-xl border bg-muted p-3 text-foreground", onDragOver: event => { if (event.dataTransfer.types.includes("application/x-vui-task"))
                        event.preventDefault(); }, onDrop: event => { event.preventDefault(); move(event.dataTransfer.getData("application/x-vui-task"), column); }, children: [_jsxs("h3", { id: `${id}-${index}`, className: "mb-3 font-semibold", children: [column.title, " ", _jsx("span", { className: "text-sm text-muted-foreground", children: column.tasks.length })] }), _jsx("ul", { className: "grid gap-2", children: column.tasks.map(task => _jsxs("li", { draggable: true, onDragStart: event => { event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("application/x-vui-task", task.id); }, className: "grid gap-2 rounded-lg border bg-background p-3", children: [_jsx("strong", { children: task.title }), task.description && _jsx("p", { className: "text-sm text-muted-foreground", children: task.description }), task.tags?.length ? _jsx("p", { className: "text-xs", children: task.tags.join(" · ") }) : null, task.assignee && _jsxs("p", { className: "text-xs text-muted-foreground", children: ["Assigned to ", task.assignee] }), _jsx("select", { "aria-label": `Move ${task.title}`, className: field, value: column.id, onChange: event => {
                                            const target = activeColumns.find(item => item.id === event.target.value);
                                            if (target)
                                                move(task.id, target);
                                        }, children: activeColumns.map(target => _jsx("option", { value: target.id, children: target.title }, target.id)) })] }, task.id)) }), onAdd && _jsx(Button, { className: "mt-2", variant: "ghost", onClick: () => onAdd(column.id), children: "Add task" })] }, column.id)) }), _jsx("p", { role: "status", className: "sr-only", children: announcement })] });
}
export function MultipleSelector({ label, options = [], defaultValue = [], value, onValueChange, onSearch, creatable = false, maxSelected = Infinity, disabled }) {
    const [local, setLocal] = useState(defaultValue);
    const selected = value ?? local;
    const [query, setQuery] = useState("");
    const [remote, setRemote] = useState();
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const id = useId();
    useEffect(() => {
        if (!onSearch || !open)
            return;
        const controller = new AbortController();
        const timeout = setTimeout(() => {
            Promise.resolve().then(() => onSearch(query, controller.signal)).then(results => {
                if (!controller.signal.aborted)
                    setRemote({ query, results });
            }, () => { if (!controller.signal.aborted)
                setRemote({ query, results: [], failed: true }); });
        }, 200);
        return () => { clearTimeout(timeout); controller.abort(); };
    }, [query, onSearch, open]);
    const search = query.trim().toLowerCase();
    const candidates = onSearch ? (remote?.query === query ? remote.results : []) : options.filter(item => item.label.toLowerCase().includes(search));
    const loading = onSearch && remote?.query !== query;
    const canCreate = creatable && !loading && search && ![...candidates, ...selected].some(item => item.label.toLowerCase() === search || item.value.toLowerCase() === search);
    const available = [...candidates.filter(item => !selected.some(option => option.value === item.value)),
        ...(canCreate ? [{ value: query.trim(), label: query.trim(), group: "Create" }] : [])];
    const selectable = available.filter(item => !item.disabled);
    const focused = selectable[Math.min(active, selectable.length - 1)];
    const groups = [...new Set(available.map(option => option.group ?? ""))];
    const popup = open && !disabled && selected.length < maxSelected;
    function update(next) {
        if (value === undefined)
            setLocal(next);
        onValueChange?.(next);
    }
    function add(option) {
        if (option.disabled || disabled || selected.length >= maxSelected)
            return;
        update([...selected, option]);
        setQuery("");
        setActive(0);
    }
    return _jsxs("div", { className: "relative grid w-full max-w-sm gap-2", children: [_jsx("label", { htmlFor: id, className: "text-sm font-medium", children: label }), selected.length > 0 && _jsx("div", { className: "flex flex-wrap gap-1", children: selected.map(item => _jsxs("button", { type: "button", disabled: disabled, "aria-label": `Remove ${item.label}`, onClick: () => update(selected.filter(option => option.value !== item.value)), className: "rounded-md border bg-muted px-2 py-1 text-xs focus-visible:ring-2 focus-visible:ring-ring", children: [item.label, " \u00D7"] }, item.value)) }), _jsx("input", { id: id, role: "combobox", "aria-autocomplete": "list", "aria-expanded": popup, "aria-controls": popup ? `${id}-list` : undefined, "aria-activedescendant": popup && focused ? `${id}-${available.indexOf(focused)}` : undefined, className: field, disabled: disabled, value: query, onBlur: () => setOpen(false), onFocus: () => setOpen(true), onChange: event => { setQuery(event.target.value); setOpen(true); setActive(0); }, onKeyDown: event => {
                    if (event.key === "Escape") {
                        setOpen(false);
                        return;
                    }
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                        event.preventDefault();
                        setOpen(true);
                        if (popup && selectable.length) {
                            const current = Math.max(0, selectable.indexOf(focused));
                            setActive((current + (event.key === "ArrowDown" ? 1 : -1) + selectable.length) % selectable.length);
                        }
                    }
                    if (event.key === "Enter" && popup && focused) {
                        event.preventDefault();
                        add(focused);
                    }
                } }), popup && _jsxs("div", { className: "absolute top-full z-10 mt-1 w-full rounded-lg border bg-background p-1 shadow-lg", children: [loading ? _jsx("p", { role: "status", className: "p-2 text-sm", children: "Searching\u2026" }) : null, !loading && !available.length && _jsx("p", { role: "status", className: "p-2 text-sm", children: remote?.failed ? "Search failed" : "No options" }), _jsx("ul", { id: `${id}-list`, role: "listbox", "aria-label": label, "aria-multiselectable": "true", className: "max-h-48 overflow-auto", children: groups.map(group => _jsx("li", { role: "presentation", children: _jsxs("ul", { role: "group", "aria-label": group || "Options", children: [group && _jsx("li", { role: "presentation", className: "px-2 text-xs text-muted-foreground", children: group }), available.filter(option => (option.group ?? "") === group).map(option => _jsx("li", { role: "option", id: `${id}-${available.indexOf(option)}`, "aria-selected": false, "aria-disabled": option.disabled || undefined, onMouseDown: event => event.preventDefault(), onClick: () => add(option), className: cn("cursor-pointer rounded-sm px-2 py-1 text-sm", option === focused && "bg-muted", option.disabled && "opacity-50"), children: option.label }, option.value))] }) }, group)) })] })] });
}
function ToastItem({ toast, dismiss }) {
    const origin = useRef(null);
    const [paused, pause] = useState(false);
    const dismissRef = useRef(dismiss);
    useEffect(() => { dismissRef.current = dismiss; }, [dismiss]);
    useEffect(() => {
        const duration = toast.duration ?? (toast.status === "loading" ? 0 : 5000);
        if (!duration || paused)
            return;
        const timeout = setTimeout(() => dismissRef.current(toast.id), duration);
        return () => clearTimeout(timeout);
    }, [paused, toast.id, toast.duration, toast.status]);
    return _jsxs("li", { className: "flex items-start gap-3 rounded-xl border bg-background p-3 text-foreground shadow-sm motion-safe:animate-[vui-reveal_180ms_ease-out]", "data-status": toast.status ?? "neutral", onMouseEnter: () => pause(true), onMouseLeave: () => pause(false), onFocus: () => pause(true), onBlur: event => { if (!event.currentTarget.contains(event.relatedTarget))
            pause(false); }, onTouchStart: event => { origin.current = event.touches[0]?.clientX ?? null; }, onTouchEnd: event => {
            const x = event.changedTouches[0]?.clientX;
            if (origin.current !== null && x !== undefined && Math.abs(x - origin.current) > 60)
                dismiss(toast.id);
            origin.current = null;
        }, children: [_jsxs("div", { role: toast.status === "error" ? "alert" : "status", className: "grow", children: [_jsx("strong", { className: toast.status === "error" ? "text-destructive" : undefined, children: toast.title }), toast.description && _jsx("p", { className: "text-sm text-muted-foreground", children: toast.description })] }), toast.action && _jsx(Button, { size: "sm", variant: "outline", onClick: toast.action.onSelect, children: toast.action.label }), _jsx(Button, { size: "icon-sm", variant: "ghost", onClick: () => dismiss(toast.id), "aria-label": `Dismiss ${toast.title}`, children: "\u00D7" })] });
}
export function ToastStack({ initialToasts, toasts, onDismiss, maxVisible = 4, children }) {
    const [local, setLocal] = useState(initialToasts ?? []);
    const visible = toasts ?? local;
    return _jsxs("section", { "aria-label": "Notifications", className: "w-full max-w-sm", children: [children, _jsx("ol", { className: "grid gap-2", children: visible.slice(0, Math.max(0, maxVisible)).map(toast => _jsx(ToastItem, { toast: toast, dismiss: id => {
                        if (toasts === undefined)
                            setLocal(current => current.filter(item => item.id !== id));
                        onDismiss?.(id);
                    } }, toast.id)) })] });
}
