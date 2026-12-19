// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EMPTY_FONT, EmptyAction, EmptyState, IconDocument, IconPlus, IconUpload, SPRING_ENTRANCE, SPRING_FLUID, usePropState, } from "./empty-state-kit.js";
const COLUMNS = [
    { id: 'customer', label: 'Customer' },
    { id: 'plan', label: 'Plan', width: '22%' },
    { id: 'seats', label: 'Seats', align: 'right', width: '14%' },
    { id: 'mrr', label: 'MRR', align: 'right', width: '18%' },
];
const SEED = [
    { id: 'r1', cells: ['Northbend Labs', 'Team', '12', '$708'] },
    { id: 'r2', cells: ['Harbour Freight', 'Pro', '4', '$96'] },
    { id: 'r3', cells: ['Ostrom & Co', 'Enterprise', '86', '$4,300'] },
];
export function TableEmpty({ panelTitle = 'Accounts', title = 'No accounts yet', description = 'The table keeps its columns so you can see the shape of what goes here. Add a row by hand or import the ones you already have.', columns = COLUMNS, seedRows = SEED, addLabel = 'Add row', importLabel = 'Import CSV', onAdd, variant = 'Overlay', className, }) {
    const [rows, setRows] = usePropState([], variant);
    const [loading, setLoading] = usePropState(variant === 'Loading', variant);
    const reduced = useReducedMotion();
    /* The skeleton resolves on a timer; the effect ends the loading state rather
       than starting it, so nothing is set synchronously on mount. */
    React.useEffect(() => {
        if (!loading)
            return;
        const timer = setTimeout(() => setLoading(false), reduced ? 250 : 1400);
        return () => clearTimeout(timer);
    }, [loading, reduced, setLoading]);
    function addRow() {
        const next = seedRows[rows.length];
        if (!next)
            return;
        setRows((current) => [...current, next]);
        onAdd?.();
    }
    const empty = rows.length === 0;
    return (_jsxs("section", { className: cn(EMPTY_FONT, 'w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white', 'shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-28px_rgba(0,0,0,0.35)]', 'dark:border-white/[0.09] dark:bg-neutral-950 dark:shadow-none', className), children: [_jsxs("header", { className: "flex items-center justify-between gap-3 border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.07]", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "truncate text-[14px] font-semibold tracking-[-0.1px] text-neutral-800 dark:text-neutral-100", children: panelTitle }), _jsx("p", { className: "mt-0.5 font-mono text-[12.5px] tabular-nums text-neutral-600 dark:text-neutral-400", children: loading ? 'loading…' : `${rows.length} rows` })] }), _jsx(EmptyAction, { emphasis: "secondary", icon: _jsx(IconPlus, {}), onClick: addRow, disabled: rows.length >= seedRows.length, className: "h-8 px-3 text-[13.5px]", children: addLabel })] }), _jsxs("div", { className: "relative", children: [_jsxs("table", { className: "w-full table-fixed border-collapse", children: [_jsx("thead", { children: _jsx("tr", { className: "border-b border-black/[0.06] dark:border-white/[0.07]", children: columns.map((column) => (_jsx("th", { scope: "col", style: { width: column.width }, className: cn('px-4 py-2.5 text-[12.5px] font-medium uppercase tracking-[0.06em] text-neutral-600 dark:text-neutral-400', column.align === 'right' ? 'text-right' : 'text-left'), children: column.label }, column.id))) }) }), _jsxs("tbody", { children: [_jsx(AnimatePresence, { initial: false, children: rows.map((row) => (_jsx(motion.tr, { layout: true, initial: reduced ? { opacity: 0 } : { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_ENTRANCE, className: "border-b border-black/[0.04] last:border-0 dark:border-white/[0.05]", children: row.cells.map((cell, index) => (_jsx("td", { className: cn('truncate px-4 py-3 text-[14px] text-neutral-700 dark:text-neutral-200', columns[index]?.align === 'right' && 'text-right font-mono tabular-nums'), children: cell }, columns[index]?.id ?? index))) }, row.id))) }), empty &&
                                        Array.from({ length: 6 }).map((_, index) => (_jsx("tr", { className: "border-b border-black/[0.04] last:border-0 dark:border-white/[0.05]", children: columns.map((column) => (_jsx("td", { className: "px-4 py-3.5", children: _jsx(motion.span, { "aria-hidden": true, initial: { opacity: 0 }, animate: loading && !reduced
                                                        ? { opacity: [0.18, 0.4, 0.18] }
                                                        : { opacity: Math.max(0.08, 0.28 - index * 0.06) }, transition: loading && !reduced
                                                        ? { duration: 1.2, repeat: Infinity, delay: index * 0.1 }
                                                        : SPRING_FLUID, className: cn('block h-2 rounded-full bg-neutral-400 dark:bg-white/40', column.align === 'right' ? 'ml-auto w-10' : 'w-[70%]') }) }, column.id))) }, index)))] })] }), _jsx(AnimatePresence, { children: empty && !loading && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: SPRING_FLUID, className: cn('inset-x-0 bottom-0 flex items-center justify-center px-6', variant === 'Inline'
                                ? 'relative py-10'
                                : /* Starts below the header row: the column labels are the
                                     one thing an empty table still has to say. */
                                    'absolute top-10 bg-gradient-to-b from-white/85 via-white/98 to-white dark:from-neutral-950/85 dark:via-neutral-950/98 dark:to-neutral-950'), children: _jsx(EmptyState, { icon: _jsx(IconDocument, {}), medallionSize: "sm", backdrop: "none", title: title, description: description, actions: _jsxs(_Fragment, { children: [_jsx(EmptyAction, { icon: _jsx(IconPlus, {}), onClick: addRow, children: addLabel }), _jsx(EmptyAction, { emphasis: "secondary", icon: _jsx(IconUpload, {}), children: importLabel })] }) }) })) })] })] }));
}
