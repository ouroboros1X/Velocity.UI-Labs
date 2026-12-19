// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DataTable } from "../../data-table.js";
const ORDERS = [
    {
        id: '#4821',
        customer: 'Freya Lindgren',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(37%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(37%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'fulfilled',
        date: 'Sep 8',
        total: 236,
        lines: [
            { item: 'Field jacket — moss, M', qty: 1, price: 148 },
            { item: 'Trail socks — 3 pack', qty: 2, price: 44 },
        ],
    },
    {
        id: '#4820',
        customer: 'Mateo Alvarez',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(111%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'processing',
        date: 'Sep 8',
        total: 89,
        lines: [{ item: 'Canvas tote — natural', qty: 1, price: 89 }],
    },
    {
        id: '#4819',
        customer: 'Aiko Watanabe',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(222%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(222%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'fulfilled',
        date: 'Sep 7',
        total: 312,
        lines: [
            { item: 'Wool overshirt — charcoal, S', qty: 1, price: 189 },
            { item: 'Beanie — rust', qty: 1, price: 38 },
            { item: 'Trail socks — 3 pack', qty: 1, price: 44 },
            { item: 'Gift wrap', qty: 1, price: 41 },
        ],
    },
    {
        id: '#4818',
        customer: 'Jonas Keller',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(333%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'cancelled',
        date: 'Sep 7',
        total: 148,
        lines: [{ item: 'Field jacket — sand, L', qty: 1, price: 148 }],
    },
    {
        id: '#4817',
        customer: 'Zara Osei',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(84%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(84%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'fulfilled',
        date: 'Sep 6',
        total: 512,
        lines: [
            { item: 'Down parka — ink, M', qty: 1, price: 420 },
            { item: 'Liner gloves', qty: 2, price: 46 },
        ],
    },
    {
        id: '#4816',
        customer: 'Leila Haddad',
        avatar: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(185%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E",
        status: 'processing',
        date: 'Sep 6',
        total: 76,
        lines: [{ item: 'Beanie — rust', qty: 2, price: 38 }],
    },
];
const STATUS_STYLE = {
    fulfilled: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-300/25',
    processing: 'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-300/25',
    cancelled: 'bg-neutral-100 text-neutral-600 ring-neutral-500/20 dark:bg-neutral-100/10 dark:text-neutral-300 dark:ring-white/15',
};
const money = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});
const columns = [
    {
        id: 'id',
        header: 'Order',
        sortable: true,
        value: (row) => row.id,
        cell: (row) => (_jsxs("span", { children: [_jsx("span", { className: "font-mono text-[13px]", children: row.id }), _jsxs("span", { className: "block text-xs font-normal text-neutral-500 dark:text-neutral-400", children: [row.lines.length, " ", row.lines.length === 1 ? 'item' : 'items'] })] })),
    },
    {
        id: 'customer',
        header: 'Customer',
        sortable: true,
        value: (row) => row.customer,
        cell: (row) => (_jsxs("span", { className: "flex items-center gap-2", children: [_jsx("img", { src: row.avatar, alt: "", loading: "lazy", width: 24, height: 24, className: "size-6 shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10" }), _jsx("span", { className: "truncate font-normal", children: row.customer })] })),
    },
    {
        id: 'status',
        header: 'Fulfillment',
        sortable: true,
        value: (row) => row.status,
        cell: (row) => (_jsxs("span", { className: `inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${STATUS_STYLE[row.status]}`, children: [_jsx("span", { "aria-hidden": "true", className: "size-1.5 rounded-full bg-current" }), row.status] })),
    },
    { id: 'date', header: 'Date', sortable: true, hideBelow: 'sm', value: (row) => row.date },
    {
        id: 'total',
        header: 'Total',
        sortable: true,
        numeric: true,
        value: (row) => row.total,
        cell: (row) => (_jsx("span", { className: "font-medium text-neutral-900 dark:text-neutral-100", children: money.format(row.total) })),
    },
];
export function OrdersTable({ variant = 'Comfortable' }) {
    return (_jsx("div", { className: "mx-auto w-full max-w-4xl px-4 py-10 sm:px-6", children: _jsx(DataTable, { data: ORDERS, columns: columns, rowId: (row) => row.id, rowLabel: (row) => `order ${row.id}`, caption: "Recent orders with fulfillment status, customer and total.", variant: variant === 'Bordered' ? 'bordered' : 'default', title: "Orders", quickFilter: { columnId: 'status', label: 'Filter by fulfillment' }, renderDetail: (row) => (_jsx("ul", { className: "flex flex-col gap-2 text-sm", children: row.lines.map((line) => (_jsxs("li", { className: "flex items-baseline justify-between gap-4", children: [_jsxs("span", { className: "text-neutral-700 dark:text-neutral-300", children: [line.item, _jsxs("span", { className: "ms-2 text-xs text-neutral-500 dark:text-neutral-400", children: ["\u00D7", line.qty] })] }), _jsx("span", { className: "font-medium text-neutral-900 tabular-nums dark:text-neutral-100", children: money.format(line.price * line.qty) })] }, line.item))) })) }) }));
}
