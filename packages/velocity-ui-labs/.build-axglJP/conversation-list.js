// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { MessageSquare, Pin } from 'lucide-react';
import { cn } from "./utils.js";
export function ConversationList({ conversations, activeId: activeProp, onSelect, onTogglePin, variant = 'Default', className, }) {
    const [activeState, setActiveState] = useState(conversations[0]?.id);
    const [pins, setPins] = useState(new Set(conversations.filter((c) => c.pinned).map((c) => c.id)));
    const active = activeProp !== undefined ? activeProp : activeState;
    const compact = variant === 'Compact';
    function select(id) {
        setActiveState(id);
        onSelect?.(id);
    }
    function togglePin(id) {
        setPins((previous) => {
            const next = new Set(previous);
            if (next.has(id))
                next.delete(id);
            else
                next.add(id);
            return next;
        });
        onTogglePin?.(id);
    }
    const groups = [];
    for (const conversation of conversations) {
        if (!groups.includes(conversation.group))
            groups.push(conversation.group);
    }
    return (_jsx("nav", { "aria-label": "Conversations", className: cn('w-full max-w-[300px] rounded-2xl border border-black/[0.08] bg-white p-2 shadow-xs dark:border-white/[0.09] dark:bg-[#0B0B0D]', className), children: groups.map((group) => (_jsxs("div", { className: "[&:not(:first-child)]:mt-3", children: [_jsx("p", { className: "px-2 pb-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-600", children: group }), _jsx("ul", { children: conversations
                        .filter((conversation) => conversation.group === group)
                        .map((conversation) => {
                        const isActive = conversation.id === active;
                        const pinned = pins.has(conversation.id);
                        return (_jsxs("li", { className: "group/item relative", children: [_jsxs("button", { type: "button", "aria-current": isActive ? 'true' : undefined, onClick: () => select(conversation.id), className: cn('flex w-full items-center gap-2 rounded-lg px-2 text-left transition-[background-color,transform] duration-150 active:scale-[0.99]', compact ? 'py-1.5' : 'py-2', 'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400', isActive
                                        ? 'bg-black/[0.05] dark:bg-white/[0.07]'
                                        : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'), children: [_jsx(MessageSquare, { className: cn('size-3.5 shrink-0', isActive
                                                ? 'text-neutral-700 dark:text-neutral-200'
                                                : 'text-neutral-300 dark:text-neutral-600') }), _jsx("span", { className: cn('min-w-0 flex-1 truncate pr-6', compact ? 'text-[12px]' : 'text-[12.5px]', isActive
                                                ? 'font-medium text-neutral-900 dark:text-neutral-50'
                                                : 'text-neutral-600 dark:text-neutral-400'), children: conversation.title })] }), _jsx("button", { type: "button", "aria-label": pinned ? `Unpin ${conversation.title}` : `Pin ${conversation.title}`, "aria-pressed": pinned, onClick: () => togglePin(conversation.id), className: cn('absolute right-1.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md', 'transition-[opacity,color,transform] duration-150 active:scale-[0.9]', 'focus-visible:opacity-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400', pinned
                                        ? 'text-neutral-700 dark:text-neutral-200'
                                        : 'text-neutral-400 opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/item:opacity-100 dark:text-neutral-500'), children: _jsx(Pin, { className: cn('size-3', pinned && 'fill-current') }) })] }, conversation.id));
                    }) })] }, group))) }));
}
export default ConversationList;
