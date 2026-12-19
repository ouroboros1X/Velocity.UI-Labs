// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUp, CornerDownLeft, Search, SearchX, } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { useTypewriter } from "./use-typewriter.js";
const DEFAULT_QUERIES = ["anim", "chart", "dialog", "side"];
const DEFAULT_GROUPS = [
    {
        label: "Pages",
        items: [
            { label: "Animated Drawer" },
            { label: "Docs" },
            { label: "Components" },
            { label: "Blocks" },
            { label: "Charts" },
            { label: "Directory" },
            { label: "Create" },
        ],
    },
    {
        label: "Components",
        items: [
            { label: "Accordion" },
            { label: "Alert" },
            { label: "Alert Dialog" },
            { label: "Animated Beam" },
            { label: "Avatar" },
            { label: "Badge" },
            { label: "Breadcrumb" },
            { label: "Button" },
            { label: "Calendar" },
            { label: "Card" },
            { label: "Carousel" },
            { label: "Chart" },
            { label: "Checkbox" },
            { label: "Combobox" },
            { label: "Command" },
            { label: "Dialog" },
            { label: "Drawer" },
            { label: "Dropdown Menu" },
            { label: "Input" },
            { label: "Navigation Menu" },
            { label: "Popover" },
            { label: "Select" },
            { label: "Sidebar" },
            { label: "Table" },
            { label: "Tabs" },
            { label: "Tooltip" },
        ],
    },
];
const ROW_SPRING = { type: "spring", stiffness: 420, damping: 34 };
function Caret() {
    return (_jsx(motion.span, { "aria-hidden": true, className: "ml-[2px] h-[18px] w-[1.5px] shrink-0 rounded-full bg-foreground", animate: { opacity: [1, 1, 0, 0] }, transition: { duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] } }));
}
export function CommandSearch({ query = "anim", queries, autoType = true, placeholder = "Search…", groups = DEFAULT_GROUPS, onSelect, height = 408, className, }) {
    const rootRef = React.useRef(null);
    const inView = useInView(rootRef, { margin: "-10% 0px" });
    const { text: typed } = useTypewriter(queries ?? DEFAULT_QUERIES, {
        typeMs: 170,
        deleteMs: 80,
        holdMs: 2800,
        gapMs: 1000,
        enabled: autoType && inView,
    });
    const displayQuery = autoType ? typed : query;
    const needle = displayQuery.trim().toLowerCase();
    const filteredGroups = React.useMemo(() => groups
        .map((group) => ({
        ...group,
        items: needle
            ? group.items.filter((item) => item.label.toLowerCase().includes(needle))
            : group.items,
    }))
        .filter((group) => group.items.length > 0), [groups, needle]);
    // The highlight tracks item identity (label), never a numeric index, so it
    // stays correct while rows animate in and out. When the hovered row is
    // filtered away it falls back to the first visible row — no state resets.
    const [hoveredLabel, setHoveredLabel] = React.useState(null);
    const visibleLabels = React.useMemo(() => new Set(filteredGroups.flatMap((g) => g.items.map((i) => i.label))), [filteredGroups]);
    const activeLabel = hoveredLabel && visibleLabels.has(hoveredLabel)
        ? hoveredLabel
        : filteredGroups[0]?.items[0]?.label ?? null;
    // The highlight is ONE persistent element positioned in the list container,
    // re-measured from the DOM whenever the active row or the filter changes.
    // (A layoutId pill breaks here: the list reflows instantly under the
    // animation and the projected position goes stale between re-renders.)
    const rowRefs = React.useRef(new Map());
    const [pillY, setPillY] = React.useState(null);
    // Remeasure when the active row or filtered list changes so the pill stays
    // aligned while auto-typing reflows results. setState bails out when unchanged.
    React.useLayoutEffect(() => {
        const row = activeLabel ? rowRefs.current.get(activeLabel) : undefined;
        const next = row ? row.offsetTop : null;
        setPillY((prev) => (prev === next ? prev : next));
    }, [activeLabel, filteredGroups]);
    const flatItems = React.useMemo(() => filteredGroups.flatMap((group) => group.items), [filteredGroups]);
    const handleKeyDown = React.useCallback((event) => {
        if (flatItems.length === 0)
            return;
        const currentIndex = Math.max(0, flatItems.findIndex((item) => item.label === activeLabel));
        if (event.key === "ArrowDown") {
            event.preventDefault();
            const next = flatItems[(currentIndex + 1) % flatItems.length];
            setHoveredLabel(next.label);
            rowRefs.current.get(next.label)?.scrollIntoView({ block: "nearest" });
            return;
        }
        if (event.key === "ArrowUp") {
            event.preventDefault();
            const prev = flatItems[(currentIndex - 1 + flatItems.length) % flatItems.length];
            setHoveredLabel(prev.label);
            rowRefs.current.get(prev.label)?.scrollIntoView({ block: "nearest" });
            return;
        }
        if (event.key === "Enter") {
            event.preventDefault();
            const selected = flatItems[currentIndex] ?? flatItems[0];
            if (selected)
                onSelect?.(selected);
        }
    }, [activeLabel, flatItems, onSelect]);
    const activeOptionId = activeLabel
        ? `command-search-option-${activeLabel.replace(/\s+/g, "-").toLowerCase()}`
        : undefined;
    return (_jsxs("div", { ref: rootRef, tabIndex: 0, role: "listbox", "aria-label": "Command search", "aria-activedescendant": activeOptionId, onKeyDown: handleKeyDown, className: cn("relative flex w-full flex-col overflow-hidden rounded-[14px] bg-white p-2 pb-11 outline-hidden", "shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_0_0_1px_rgba(10,10,10,0.05)] drop-shadow-[0_4px_14.2px_rgba(108,108,108,0.25)]", "focus-visible:ring-2 focus-visible:ring-neutral-400/40 dark:focus-visible:ring-neutral-500/40", "dark:bg-neutral-950 dark:shadow-[0_1px_3px_0_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.12)]", className), style: { height }, children: [_jsxs("div", { className: "flex h-9 shrink-0 items-center gap-3 rounded-lg border border-border bg-neutral-200/50 px-3 dark:bg-neutral-800/50", children: [_jsx(Search, { className: "h-4 w-4 shrink-0 text-muted-foreground" }), _jsxs("div", { className: "flex min-w-0 flex-1 items-center font-inter text-base text-[#020202] dark:text-neutral-50", children: [_jsx("span", { className: "whitespace-pre", children: displayQuery }), _jsx(Caret, {}), !displayQuery ? (_jsx("span", { className: "ml-1 truncate text-muted-foreground/60", children: placeholder })) : null] })] }), _jsxs("div", { className: "relative flex-1 overflow-y-auto overflow-x-hidden", onMouseLeave: () => setHoveredLabel(null), children: [_jsx(motion.span, { "aria-hidden": true, initial: false, animate: {
                            y: pillY ?? 0,
                            opacity: pillY === null ? 0 : 1,
                        }, transition: { type: "spring", stiffness: 420, damping: 36 }, className: "pointer-events-none absolute inset-x-0 top-0 h-9 rounded-lg bg-neutral-200/50 dark:bg-neutral-800/60" }), filteredGroups.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "px-3 pb-1 pt-4 text-xs font-medium leading-4 text-muted-foreground", children: group.label }), group.items.map((item) => {
                                const active = item.label === activeLabel;
                                return (_jsx(motion.button, { id: `command-search-option-${item.label.replace(/\s+/g, "-").toLowerCase()}`, ref: (el) => {
                                        if (el)
                                            rowRefs.current.set(item.label, el);
                                        else
                                            rowRefs.current.delete(item.label);
                                    }, type: "button", role: "option", "aria-selected": active, tabIndex: -1, onClick: () => onSelect?.(item), onMouseEnter: () => setHoveredLabel(item.label), onFocus: () => setHoveredLabel(item.label), whileTap: { scale: 0.985 }, className: "relative flex h-9 w-full items-center gap-3 rounded-lg px-3 text-left outline-hidden", children: _jsxs("span", { className: "flex min-w-0 items-center gap-3", children: [_jsx(motion.span, { animate: { x: active ? 2 : 0 }, transition: ROW_SPRING, className: "shrink-0 text-muted-foreground [&_svg]:h-4 [&_svg]:w-4", children: item.icon ?? _jsx(ArrowRight, {}) }), _jsx("span", { className: cn("truncate text-sm font-medium leading-5 transition-colors duration-150", active
                                                    ? "text-neutral-900 dark:text-neutral-100"
                                                    : "text-neutral-900/80 dark:text-neutral-100/80"), children: _jsx(Highlighted, { label: item.label, needle: needle }) })] }) }, item.label));
                            })] }, group.label))), _jsx(AnimatePresence, { children: filteredGroups.length === 0 ? (_jsxs(motion.div, { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.2, ease: "easeOut" }, className: "flex flex-col items-center gap-2 pt-10 text-center", children: [_jsx(SearchX, { className: "h-5 w-5 text-muted-foreground/60" }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["No results for\u00A0", _jsxs("span", { className: "font-medium text-foreground", children: ["\u201C", displayQuery, "\u201D"] })] })] })) : null })] }), _jsxs("div", { className: "absolute inset-x-0 bottom-0 z-10 flex h-11 items-center gap-2 rounded-b-[14px] border-t border-border bg-neutral-50 px-4 dark:bg-neutral-900/60", children: [_jsx("kbd", { className: "flex h-[22px] w-[22px] items-center justify-center rounded-md border border-border bg-white dark:bg-neutral-900", children: _jsx(ArrowUp, { className: "h-3 w-3 text-muted-foreground" }) }), _jsx("kbd", { className: "flex h-[22px] w-[22px] items-center justify-center rounded-md border border-border bg-white dark:bg-neutral-900", children: _jsx(ArrowDown, { className: "h-3 w-3 text-muted-foreground" }) }), _jsx("span", { className: "font-inter text-xs font-medium text-[#71717a] dark:text-neutral-400", children: "Navigate" }), _jsx("kbd", { className: "ml-2 flex h-[22px] w-[22px] items-center justify-center rounded-md border border-border bg-white dark:bg-neutral-900", children: _jsx(CornerDownLeft, { className: "h-3 w-3 text-muted-foreground" }) }), _jsx("span", { className: "font-inter text-xs font-medium text-[#71717a] dark:text-neutral-400", children: "Select" })] })] }));
}
function Highlighted({ label, needle }) {
    if (!needle)
        return _jsx(_Fragment, { children: label });
    const start = label.toLowerCase().indexOf(needle);
    if (start === -1)
        return _jsx(_Fragment, { children: label });
    const end = start + needle.length;
    return (_jsxs(_Fragment, { children: [label.slice(0, start), _jsx("span", { className: "rounded-[3px] bg-amber-200/40 dark:bg-amber-400/15", children: label.slice(start, end) }), label.slice(end)] }));
}
