"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
export function Trace({ className, ...props }) {
    return _jsx("div", { ...props, className: ["space-y-1 text-foreground", className].filter(Boolean).join(" ") });
}
export function TraceLine({ status = "pending", className, ...props }) {
    return _jsx("div", { ...props, "data-status": status, className: ["flex items-start gap-3", className].filter(Boolean).join(" ") });
}
export function TraceIcon({ className, ...props }) {
    return _jsx("span", { "aria-hidden": "true", ...props, className: ["mt-1 inline-grid size-5 shrink-0 place-items-center rounded-full border border-border text-xs", className].filter(Boolean).join(" ") });
}
export function TraceTitle({ className, ...props }) {
    return _jsx("span", { ...props, className: ["font-medium text-sm", className].filter(Boolean).join(" ") });
}
export function TraceDescription({ className, ...props }) {
    return _jsx("div", { ...props, className: ["text-sm text-muted-foreground", className].filter(Boolean).join(" ") });
}
const Context = React.createContext(null);
export function TraceCollapsible({ open, defaultOpen = false, onOpenChange, children, ...props }) {
    const [local, setLocal] = React.useState(defaultOpen);
    const id = React.useId(), current = open ?? local;
    const toggle = () => { if (open === undefined)
        setLocal(!current); onOpenChange?.(!current); };
    return _jsx(Context.Provider, { value: { open: current, toggle, id }, children: _jsx("div", { ...props, children: children }) });
}
export function TraceCollapsibleTrigger({ onClick, ...props }) {
    const context = React.useContext(Context);
    if (!context)
        throw Error("TraceCollapsibleTrigger requires TraceCollapsible");
    return _jsx("button", { type: "button", ...props, "aria-expanded": context.open, "aria-controls": context.id, onClick: e => { onClick?.(e); if (!e.defaultPrevented)
            context.toggle(); } });
}
export function TraceCollapsibleContent(props) {
    const context = React.useContext(Context);
    if (!context)
        throw Error("TraceCollapsibleContent requires TraceCollapsible");
    return _jsx("div", { ...props, id: context.id, hidden: !context.open });
}
