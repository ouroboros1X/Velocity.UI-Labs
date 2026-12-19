"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Calendar } from "../calendar.js";
import { Popover, PopoverContent, PopoverTrigger } from "../popover.js";
import { Button } from "../button.js";
const field = "rounded-lg border border-border bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const join = (...v) => v.filter(Boolean).join(" ");
function useControllable(value, initial, onChange) {
    const [local, setLocal] = React.useState(initial);
    return [value === undefined ? local : value, (next) => {
            if (value === undefined)
                setLocal(next);
            onChange?.(next);
        }];
}
export function Autocomplete({ options, value, defaultValue = "", onValueChange, placeholder, label, disabled, className }) {
    const id = React.useId();
    const [text, setText] = useControllable(value, defaultValue, onValueChange);
    return _jsxs(_Fragment, { children: [_jsx("input", { "aria-label": label, list: id, value: text, disabled: disabled, placeholder: placeholder, onChange: e => setText(e.target.value), className: join(field, className) }), _jsx("datalist", { id: id, children: options.filter(o => !o.disabled).map(o => _jsx("option", { value: o.value, children: o.label }, o.value)) })] });
}
export function CheckboxGroup({ options, label, value, defaultValue = [], onValueChange, disabled, className }) {
    const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
    return _jsxs("fieldset", { disabled: disabled, className: join("space-y-2", className), children: [_jsx("legend", { className: "mb-2 text-sm font-medium", children: label }), options.map(o => _jsxs("label", { className: "flex items-center gap-2 text-sm", children: [_jsx("input", { type: "checkbox", disabled: o.disabled, checked: selected.includes(o.value), onChange: e => setSelected(e.target.checked ? [...selected, o.value] : selected.filter(v => v !== o.value)) }), o.label] }, o.value))] });
}
export function RadioButtonGroup({ options, label, value, defaultValue = "", onValueChange, disabled, className }) {
    const id = React.useId();
    const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
    return _jsxs("fieldset", { disabled: disabled, className: className, children: [_jsx("legend", { className: "mb-2 text-sm font-medium", children: label }), _jsx("div", { className: "flex flex-wrap gap-2", children: options.map(o => _jsxs("label", { className: "relative cursor-pointer", children: [_jsx("input", { className: "peer sr-only", type: "radio", name: id, value: o.value, checked: selected === o.value, disabled: o.disabled, onChange: () => setSelected(o.value) }), _jsx("span", { className: "block rounded-lg border border-border px-3 py-2 text-sm peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:opacity-40", children: o.label })] }, o.value)) })] });
}
export function DateField({ value, defaultValue = "", onValueChange, className, ...props }) {
    const [date, setDate] = useControllable(value, defaultValue, onValueChange);
    return _jsx("input", { ...props, type: "date", value: date, onChange: e => setDate(e.target.value), className: join(field, className) });
}
export function DatePicker({ value, defaultValue, onValueChange, placeholder = "Choose a date", disabled, className }) {
    const [date, setDate] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    return _jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsx(Button, { variant: "outline", disabled: disabled, className: className, children: date ? date.toLocaleDateString() : placeholder }) }), _jsx(PopoverContent, { className: "w-auto p-0", children: _jsx(Calendar, { mode: "single", selected: date, onSelect: d => { setDate(d); setOpen(false); } }) })] });
}
export function DateRangePicker({ value, defaultValue = { start: "", end: "" }, onValueChange, disabled, className }) {
    const [range, setRange] = useControllable(value, defaultValue, onValueChange);
    return _jsxs("fieldset", { disabled: disabled, className: join("flex flex-wrap gap-3", className), children: [_jsx("legend", { className: "mb-2 text-sm font-medium", children: "Date range" }), _jsxs("label", { className: "grid gap-1 text-sm", children: ["Start", _jsx("input", { type: "date", className: field, value: range.start, max: range.end || undefined, onChange: e => setRange({ ...range, start: e.target.value }) })] }), _jsxs("label", { className: "grid gap-1 text-sm", children: ["End", _jsx("input", { type: "date", className: field, value: range.end, min: range.start || undefined, onChange: e => setRange({ ...range, end: e.target.value }) })] })] });
}
export function ProgressCircle({ value, max = 100, label, size = 40, className }) {
    const fraction = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
    return _jsxs("span", { role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": fraction * max, className: join("inline-grid place-items-center text-foreground", className), style: { width: size, height: size }, children: [_jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 40 40", className: "col-start-1 row-start-1 size-full -rotate-90", children: [_jsx("circle", { cx: "20", cy: "20", r: "16", fill: "none", stroke: "currentColor", strokeOpacity: ".15", strokeWidth: "4" }), _jsx("circle", { cx: "20", cy: "20", r: "16", fill: "none", stroke: "currentColor", strokeWidth: "4", strokeLinecap: "round", pathLength: "100", strokeDasharray: `${fraction * 100} 100` })] }), _jsxs("span", { "aria-hidden": "true", className: "col-start-1 row-start-1 text-[10px] tabular-nums", children: [Math.round(fraction * 100), "%"] })] });
}
export function Chip({ onRemove, removeLabel = "Remove", className, children, ...props }) {
    return _jsxs("span", { ...props, className: join("inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground", className), children: [children, onRemove && _jsx("button", { type: "button", "aria-label": removeLabel, onClick: onRemove, className: "rounded-full px-1 focus-visible:ring-2 focus-visible:ring-ring", children: "\u00D7" })] });
}
export function TrendChip({ value, suffix = "%", children, ...props }) {
    return _jsxs(Chip, { ...props, children: [_jsxs("span", { "aria-label": value > 0 ? "Increasing" : value < 0 ? "Decreasing" : "Unchanged", children: [value > 0 ? "↗" : value < 0 ? "↘" : "→", " ", Math.abs(value), suffix] }), children] });
}
export function ScrollShadow({ axis = "vertical", className, onScroll, ...props }) {
    const [edges, setEdges] = React.useState({ start: false, end: false });
    const ref = React.useRef(null);
    const update = React.useCallback(() => {
        const el = ref.current;
        if (!el)
            return;
        const pos = axis === "vertical" ? el.scrollTop : el.scrollLeft;
        const total = axis === "vertical" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
        setEdges({ start: pos > 1, end: pos < total - 1 });
    }, [axis]);
    React.useEffect(() => {
        update();
        const observer = new ResizeObserver(update);
        if (ref.current)
            observer.observe(ref.current);
        return () => observer.disconnect();
    }, [update]);
    return _jsxs("div", { className: "relative min-h-0 min-w-0", children: [_jsx("div", { ...props, ref: ref, onScroll: e => { update(); onScroll?.(e); }, className: join(axis === "vertical" ? "overflow-y-auto" : "overflow-x-auto", className) }), edges.start && _jsx("span", { "aria-hidden": "true", className: join("pointer-events-none absolute inset-0", axis === "vertical" ? "bottom-auto h-4 bg-gradient-to-b" : "right-auto w-4 bg-gradient-to-r", "from-black/15 to-transparent") }), edges.end && _jsx("span", { "aria-hidden": "true", className: join("pointer-events-none absolute inset-0", axis === "vertical" ? "top-auto h-4 bg-gradient-to-t" : "left-auto w-4 bg-gradient-to-l", "from-black/15 to-transparent") })] });
}
export function DataGrid({ rows, columns, getRowId, label, selectedIds, defaultSelectedIds = [], onSelectionChange, selectable = false, emptyMessage = "No results", className }) {
    const [selected, setSelected] = useControllable(selectedIds, defaultSelectedIds, onSelectionChange);
    const [sort, setSort] = React.useState(null);
    const sortColumn = columns.find(c => c.id === sort?.id);
    const ordered = React.useMemo(() => {
        if (!sort || !sortColumn?.sortValue)
            return rows;
        const value = sortColumn.sortValue;
        return [...rows].sort((a, b) => {
            const x = value(a), y = value(b);
            const comparison = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
            return sort.direction === "ascending" ? comparison : -comparison;
        });
    }, [rows, sort, sortColumn]);
    const ids = rows.map(getRowId);
    const all = ids.length > 0 && ids.every(id => selected.includes(id));
    const some = ids.some(id => selected.includes(id));
    const checkbox = React.useRef(null);
    React.useEffect(() => { if (checkbox.current)
        checkbox.current.indeterminate = some && !all; }, [some, all]);
    return _jsx("div", { className: join("overflow-x-auto rounded-lg border border-border", className), children: _jsxs("table", { "aria-label": label, className: "w-full border-collapse text-left text-sm text-foreground", children: [_jsx("thead", { className: "bg-muted", children: _jsxs("tr", { children: [selectable && _jsx("th", { className: "px-3 py-2", children: _jsx("input", { ref: checkbox, type: "checkbox", "aria-label": "Select all rows", checked: all, disabled: !ids.length, onChange: () => setSelected(all ? selected.filter(id => !ids.includes(id)) : [...new Set([...selected, ...ids])]) }) }), columns.map(c => _jsx("th", { scope: "col", "aria-sort": sort?.id === c.id ? sort.direction : undefined, className: "px-3 py-2 font-medium", children: c.sortValue ? _jsxs("button", { type: "button", className: "rounded focus-visible:ring-2 focus-visible:ring-ring", onClick: () => setSort(old => ({ id: c.id, direction: old?.id === c.id && old.direction === "ascending" ? "descending" : "ascending" })), children: [c.header, " ", sort?.id === c.id ? sort.direction === "ascending" ? "↑" : "↓" : "↕"] }) : c.header }, c.id))] }) }), _jsx("tbody", { children: ordered.length ? ordered.map(row => {
                        const id = getRowId(row), checked = selected.includes(id);
                        return _jsxs("tr", { className: "border-t border-border", children: [selectable && _jsx("td", { className: "px-3 py-2", children: _jsx("input", { type: "checkbox", "aria-label": "Select row " + id, checked: checked, onChange: e => setSelected(e.target.checked ? [...selected, id] : selected.filter(v => v !== id)) }) }), columns.map(c => _jsx("td", { className: "px-3 py-2", children: c.cell(row) }, c.id))] }, id);
                    }) : _jsx("tr", { children: _jsx("td", { colSpan: Math.max(1, columns.length + (selectable ? 1 : 0)), className: "p-4 text-muted-foreground", children: emptyMessage }) }) })] }) });
}
