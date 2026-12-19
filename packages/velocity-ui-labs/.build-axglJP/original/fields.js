"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
function useValue({ value, defaultValue, onValueChange }) {
    const [internal, setInternal] = React.useState(defaultValue);
    const current = value === undefined ? internal : value;
    const update = (next) => {
        if (value === undefined)
            setInternal(next);
        onValueChange?.(next);
    };
    return [current, update];
}
function classes(...values) {
    return values.filter(Boolean).join(" ");
}
export function NumberField({ value, defaultValue = 0, min, max, step = 1, onValueChange, disabled, className, ...props }) {
    const [number, update] = useValue({ value, defaultValue, onValueChange });
    const [draft, setDraft] = React.useState(null);
    const clamp = (n) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
    const increment = (direction) => {
        const next = clamp(Number((number + direction * Math.abs(step || 1)).toPrecision(12)));
        setDraft(null);
        update(next);
    };
    return _jsxs("div", { className: classes("inline-flex items-center rounded-lg border border-border bg-background text-foreground", className), children: [_jsx("button", { type: "button", "aria-label": "Decrease value", disabled: disabled || number <= (min ?? -Infinity), onClick: () => increment(-1), className: "px-3 py-2 disabled:opacity-40", children: "\u2212" }), _jsx("input", { ...props, type: "number", min: min, max: max, step: step, disabled: disabled, value: draft ?? number, className: "w-20 bg-transparent text-center tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring", onChange: e => {
                    const text = e.currentTarget.value;
                    setDraft(text);
                    if (text !== "" && Number.isFinite(Number(text)))
                        update(clamp(Number(text)));
                }, onBlur: e => { setDraft(null); props.onBlur?.(e); } }), _jsx("button", { type: "button", "aria-label": "Increase value", disabled: disabled || number >= (max ?? Infinity), onClick: () => increment(1), className: "px-3 py-2 disabled:opacity-40", children: "+" })] });
}
export function SearchField({ value, defaultValue = "", onValueChange, onClear, disabled, className, ...props }) {
    const [text, update] = useValue({ value, defaultValue, onValueChange });
    const input = React.useRef(null);
    return _jsxs("div", { className: classes("inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 text-foreground focus-within:ring-2 focus-within:ring-ring", className), children: [_jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "1.8", children: [_jsx("circle", { cx: "10.5", cy: "10.5", r: "6.5" }), _jsx("path", { d: "m15.5 15.5 5 5" })] }), _jsx("input", { ...props, ref: input, type: "search", disabled: disabled, value: text, onChange: e => update(e.currentTarget.value), className: "min-w-0 bg-transparent py-2 outline-none [&::-webkit-search-cancel-button]:hidden" }), text && _jsx("button", { type: "button", disabled: disabled, "aria-label": "Clear search", onClick: () => { update(""); onClear?.(); input.current?.focus(); }, className: "rounded px-1 focus-visible:ring-2 focus-visible:ring-ring", children: "\u00D7" })] });
}
export function ColorPicker({ value, defaultValue = "#147858", onValueChange, className, ...props }) {
    const [color, update] = useValue({ value, defaultValue, onValueChange });
    const id = React.useId();
    return _jsxs("label", { htmlFor: props.id ?? id, className: classes("inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-foreground", className), children: [_jsx("input", { ...props, id: props.id ?? id, type: "color", value: color, onChange: e => update(e.currentTarget.value), className: "size-7 cursor-pointer rounded border-0 bg-transparent p-0" }), _jsx("span", { className: "font-mono text-sm uppercase", children: color })] });
}
export function Meter({ value, min = 0, max = 100, className, ...props }) {
    const fraction = max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0;
    return _jsxs("span", { className: classes("inline-flex items-center gap-3 text-sm text-foreground", className), children: [_jsx("meter", { ...props, min: min, max: max, value: value, className: "sr-only" }), _jsx("span", { "aria-hidden": "true", className: "h-2 w-32 overflow-hidden rounded-full bg-muted", children: _jsx("span", { className: "block h-full rounded-full bg-primary", style: { width: fraction * 100 + "%" } }) }), _jsxs("span", { "aria-hidden": "true", className: "tabular-nums", children: [Math.round(fraction * 100), "%"] })] });
}
export function CloseButton({ className, "aria-label": label = "Close", ...props }) {
    return _jsx("button", { type: "button", ...props, "aria-label": label, className: classes("inline-grid size-8 place-items-center rounded-full text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", className), children: _jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", children: _jsx("path", { d: "m6 6 12 12M18 6 6 18" }) }) });
}
export function NumberValue({ value, duration = 500, format, locale, className, ...props }) {
    const [display, setDisplay] = React.useState(value);
    const previous = React.useRef(value);
    React.useEffect(() => {
        const start = previous.current;
        if (typeof window === "undefined" || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            previous.current = value;
            setDisplay(value);
            return;
        }
        let frame = 0;
        let began;
        const tick = (time) => {
            began ??= time;
            const progress = Math.min(1, (time - began) / duration);
            const next = start + (value - start) * (1 - Math.pow(1 - progress, 3));
            previous.current = next;
            setDisplay(next);
            if (progress < 1)
                frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(frame);
    }, [value, duration]);
    const formatter = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format]);
    return _jsx("span", { ...props, className: classes("tabular-nums", className), "aria-label": props["aria-label"] ?? formatter.format(value), children: formatter.format(display) });
}
