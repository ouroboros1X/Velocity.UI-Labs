// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Input } from "../../../ui/input.js";
import { cn } from "../../../../lib/utils.js";
import { DropTarget, EmptyAction, EmptyHint, EmptyPanel, EmptyState, IconCategory, IconPlus, SPRING_ENTRANCE, SPRING_FLUID, usePropState, } from "./empty-state-kit.js";
const COLUMNS = [
    {
        id: 'todo',
        name: 'Backlog',
        cards: [
            { id: 'c1', title: 'Audit the retry budget', tag: 'infra' },
            { id: 'c2', title: 'Ship the CSV importer', tag: 'growth' },
        ],
    },
    { id: 'doing', name: 'In progress', cards: [] },
    {
        id: 'done',
        name: 'Shipped',
        cards: [{ id: 'c3', title: 'Region picker in the footer', tag: 'ui' }],
    },
];
export function BoardEmpty({ panelTitle = 'Sprint 14', title = 'Nothing in progress', description = 'Drag a card in from the backlog, or write one straight into the column.', columns = COLUMNS, emptyColumnId = 'doing', addLabel = 'Add card', onMove, variant = 'Board', className, }) {
    const [board, setBoard] = usePropState(columns, columns);
    const [dragging, setDragging] = React.useState(null);
    const [over, setOver] = React.useState(false);
    const [composing, setComposing] = React.useState(false);
    const [draft, setDraft] = React.useState('');
    const nextId = React.useRef(0);
    const reduced = useReducedMotion();
    const target = board.find((column) => column.id === emptyColumnId);
    const shown = variant === 'Column' && target ? [target] : board;
    function move(cardId) {
        setBoard((current) => {
            const card = current.flatMap((column) => column.cards).find((item) => item.id === cardId);
            if (!card)
                return current;
            return current.map((column) => column.id === emptyColumnId
                ? { ...column, cards: [...column.cards, card] }
                : { ...column, cards: column.cards.filter((item) => item.id !== cardId) });
        });
        onMove?.(cardId, emptyColumnId);
    }
    function commit(event) {
        event.preventDefault();
        const value = draft.trim();
        if (!value)
            return;
        const card = { id: `n${(nextId.current += 1)}`, title: value, tag: 'new' };
        setBoard((current) => current.map((column) => column.id === emptyColumnId ? { ...column, cards: [...column.cards, card] } : column));
        setDraft('');
        setComposing(false);
    }
    return (_jsxs(EmptyPanel, { title: panelTitle, meta: `${board.reduce((sum, column) => sum + column.cards.length, 0)} cards`, className: className, bodyClassName: "px-4 py-5 sm:px-5 sm:py-6", children: [_jsx("div", { className: cn('grid gap-3', variant === 'Column' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'), children: shown.map((column) => {
                    const isTarget = column.id === emptyColumnId;
                    const isEmpty = column.cards.length === 0;
                    return (_jsxs("div", { className: "min-w-0", children: [_jsxs("div", { className: "mb-2 flex items-center justify-between px-1", children: [_jsx("span", { className: "text-[13px] font-medium text-neutral-700 dark:text-neutral-300", children: column.name }), _jsx("span", { className: "font-mono text-[12.5px] tabular-nums text-neutral-600 dark:text-neutral-400", children: column.cards.length })] }), _jsxs(DropTarget, { active: isTarget && over, onDragOver: (event) => {
                                    if (!isTarget)
                                        return;
                                    event.preventDefault();
                                    setOver(true);
                                }, onDragLeave: () => isTarget && setOver(false), onDrop: (event) => {
                                    if (!isTarget)
                                        return;
                                    event.preventDefault();
                                    setOver(false);
                                    const id = event.dataTransfer.getData('text/plain');
                                    if (id)
                                        move(id);
                                    setDragging(null);
                                }, className: cn('flex min-h-[188px] flex-col gap-2 p-2', !isTarget && 'border-transparent bg-black/[0.02] dark:bg-white/[0.03]'), children: [_jsx(AnimatePresence, { initial: false, children: column.cards.map((card) => (_jsx(motion.div, { layout: true, initial: reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }, animate: { opacity: dragging === card.id ? 0.45 : 1, y: 0, scale: 1 }, exit: { opacity: 0, scale: 0.95 }, transition: SPRING_ENTRANCE, children: _jsxs("div", { draggable: true, onDragStart: (event) => {
                                                    event.dataTransfer.setData('text/plain', card.id);
                                                    event.dataTransfer.effectAllowed = 'move';
                                                    setDragging(card.id);
                                                }, onDragEnd: () => setDragging(null), className: "cursor-grab rounded-xl border border-black/[0.08] bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] active:cursor-grabbing dark:border-white/[0.1] dark:bg-neutral-900", children: [_jsx("p", { className: "text-[13.5px] font-medium text-neutral-800 dark:text-neutral-100", children: card.title }), _jsx("p", { className: "mt-1 font-mono text-[12px] uppercase tracking-[0.07em] text-neutral-600 dark:text-neutral-400", children: card.tag })] }) }, card.id))) }), isTarget && isEmpty && !composing && (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: SPRING_FLUID, className: "flex flex-1 items-center justify-center py-2", children: _jsx(EmptyState, { icon: _jsx(IconCategory, {}), medallionSize: "sm", backdrop: "none", title: over ? 'Drop it here' : title, description: description, className: "max-w-[260px]", actions: _jsx(EmptyAction, { emphasis: "secondary", icon: _jsx(IconPlus, {}), onClick: () => setComposing(true), className: "h-8 px-3 text-[13px]", children: addLabel }) }) })), isTarget && composing && (_jsxs(motion.form, { onSubmit: commit, initial: reduced ? { opacity: 0 } : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: SPRING_FLUID, className: "flex flex-col gap-1.5", children: [_jsx(Input, { autoFocus: true, value: draft, placeholder: "Card title", onChange: (event) => setDraft(event.target.value), onKeyDown: (event) => {
                                                    if (event.key === 'Escape') {
                                                        setComposing(false);
                                                        setDraft('');
                                                    }
                                                }, className: "h-8 rounded-xl border-black/[0.12] bg-white text-[13.5px] shadow-none dark:border-white/[0.14] dark:bg-white/[0.05]" }), _jsxs("div", { className: "flex gap-1.5", children: [_jsx(EmptyAction, { type: "submit", className: "h-8 px-3 text-[13px]", children: "Add" }), _jsx(EmptyAction, { emphasis: "quiet", type: "button", onClick: () => setComposing(false), className: "h-8 px-2.5 text-[13px]", children: "Cancel" })] })] })), isTarget && !isEmpty && !composing && (_jsx(EmptyAction, { emphasis: "quiet", icon: _jsx(IconPlus, {}), onClick: () => setComposing(true), className: "h-8 justify-start px-2 text-[13px]", children: addLabel }))] })] }, column.id));
                }) }), _jsx("p", { className: "mt-4 text-center", children: _jsx(EmptyHint, { children: "Cards are draggable \u2014 the backlog column is a real source." }) })] }));
}
