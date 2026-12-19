// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconBag, IconBuy, IconPlus, SPRING_ENTRANCE, SPRING_SNAPPY, VIEWPORT, } from "./empty-state-kit.js";
const PRODUCTS = [
    { id: 'p1', name: 'Field Notebook', detail: 'A5 · dot grid', price: 18 },
    { id: 'p2', name: 'Machined Pen', detail: 'Brass · 0.5mm', price: 64 },
    { id: 'p3', name: 'Desk Mat', detail: 'Wool felt · charcoal', price: 45 },
];
export function CartEmpty({ panelTitle = 'Cart', title = 'Your cart is empty', description = 'Nothing in here yet. These are the three things you looked at last, and adding one puts it straight in the bag.', products = PRODUCTS, currency = '$', shopLabel = 'Continue shopping', onAdd, variant = 'Recent', className, }) {
    const [lines, setLines] = React.useState([]);
    const reduced = useReducedMotion();
    const subtotal = lines.reduce((sum, id) => sum + (products.find((product) => product.id === id)?.price ?? 0), 0);
    function add(id) {
        setLines((current) => [...current, id]);
        onAdd?.(id);
    }
    return (_jsx(EmptyPanel, { title: panelTitle, meta: lines.length ? `${lines.length} item${lines.length > 1 ? 's' : ''}` : 'No items', toolbar: _jsxs("span", { className: "flex items-center gap-1.5 rounded-full border border-black/[0.07] px-2.5 py-1 dark:border-white/[0.09]", children: [_jsx("span", { className: "text-neutral-400 [&_svg]:size-3.5 dark:text-neutral-500", children: _jsx(IconBag, {}) }), _jsx("span", { className: "overflow-hidden font-mono text-[12.5px] tabular-nums text-neutral-700 dark:text-neutral-300", children: _jsx(AnimatePresence, { initial: false, mode: "popLayout", children: _jsxs(motion.span, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: reduced ? { opacity: 0 } : { opacity: 0, y: -8 }, transition: SPRING_SNAPPY, className: "inline-block", children: [currency, subtotal] }, subtotal) }) })] }), className: className, children: _jsx(EmptyState, { icon: _jsx(IconBag, {}), backdrop: "orbit", badge: lines.length ? (_jsx(motion.span, { initial: reduced ? { opacity: 0 } : { scale: 0.5, opacity: 0 }, whileInView: { scale: 1, opacity: 1 }, viewport: VIEWPORT, transition: SPRING_SNAPPY, className: "grid size-[18px] place-items-center rounded-full bg-neutral-900 font-mono text-[12px] font-medium tabular-nums text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900", children: lines.length }, lines.length)) : undefined, title: lines.length ? `${lines.length} item${lines.length > 1 ? 's' : ''} in the bag` : title, description: lines.length
                ? `Subtotal ${currency}${subtotal}. Shipping and tax are worked out at checkout.`
                : description, actions: lines.length ? (_jsxs(_Fragment, { children: [_jsx(EmptyAction, { icon: _jsx(IconBuy, {}), children: "Checkout" }), _jsx(EmptyAction, { emphasis: "quiet", onClick: () => setLines([]), children: "Empty the bag" })] })) : (_jsx(EmptyAction, { emphasis: "secondary", children: shopLabel })), footnote: lines.length ? undefined : 'Free returns for 30 days, no questions.', children: variant === 'Recent' && (_jsx("div", { className: "grid w-full max-w-[520px] grid-cols-1 gap-2 sm:grid-cols-3", children: products.map((product, index) => {
                    const count = lines.filter((id) => id === product.id).length;
                    return (_jsxs(motion.div, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT, transition: reduced ? { duration: 0.15 } : { ...SPRING_ENTRANCE, delay: 0.05 * index }, className: cn('flex flex-col rounded-xl border p-3 text-left transition-colors duration-200', count
                            ? 'border-black/[0.14] bg-black/[0.025] dark:border-white/20 dark:bg-white/[0.05]'
                            : 'border-black/[0.07] dark:border-white/[0.09]'), children: [_jsx("span", { "aria-hidden": true, className: "mb-2.5 h-14 rounded-lg bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.045)_0_6px,transparent_6px_12px)] dark:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.06)_0_6px,transparent_6px_12px)]" }), _jsx("span", { className: "truncate text-[13.5px] font-medium text-neutral-800 dark:text-neutral-100", children: product.name }), _jsx("span", { className: "truncate text-[12.5px] text-neutral-600 dark:text-neutral-400", children: product.detail }), _jsxs("span", { className: "mt-2 flex items-center justify-between gap-2", children: [_jsxs("span", { className: "font-mono text-[13px] tabular-nums text-neutral-700 dark:text-neutral-200", children: [currency, product.price] }), _jsx(EmptyAction, { emphasis: "secondary", icon: _jsx(IconPlus, {}), onClick: () => add(product.id), "aria-label": `Add ${product.name} to the bag`, className: "h-7 px-2 text-[12.5px]", children: count ? `${count}` : 'Add' })] })] }, product.id));
                }) })) }) }));
}
