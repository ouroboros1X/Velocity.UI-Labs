"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Button } from "../button.js";
const box = "grid min-w-0 gap-3 rounded-lg border bg-background p-4 text-foreground [&_select]:rounded-md [&_select]:border [&_select]:p-2 [&_input]:min-w-0 [&_input]:rounded-md [&_input]:border [&_input]:p-2";
const row = "flex items-center gap-2 flex-wrap";
const total = (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0);
function Quantity({ value, change, label }) {
    return _jsxs("div", { className: row, children: [_jsx(Button, { variant: "outline", "aria-label": "Decrease " + label, disabled: value <= 1, onClick: () => change(value - 1), children: "\u2212" }), _jsx("span", { children: value }), _jsx(Button, { variant: "outline", "aria-label": "Increase " + label, onClick: () => change(value + 1), children: "+" })] });
}
export function ProductBrowser({ products, onAdd }) {
    const [category, set] = useState(""), [price, filter] = useState(""), [cart, add] = useState([]);
    return _jsxs("section", { className: box, children: [_jsxs("div", { className: row, children: [_jsxs("select", { "aria-label": "Category", onChange: e => set(e.target.value), children: [_jsx("option", { value: "", children: "All categories" }), [...new Set(products.map(p => p.category))].map(c => _jsx("option", { children: c }, c))] }), _jsx("input", { type: "number", min: "0", placeholder: "Maximum price", "aria-label": "Maximum price", value: price, onChange: e => filter(e.target.value) })] }), products.filter(p => (!category || p.category === category) && (!price || p.price <= +price)).map(p => _jsxs("div", { className: row, children: [p.name, " \u00B7 ", p.price.toFixed(2), _jsxs(Button, { onClick: () => { add([...cart, p]); onAdd?.(p); }, children: ["Add ", p.name] })] }, p.id)), _jsxs("output", { children: [cart.length, " items \u00B7 ", cart.reduce((t, p) => t + p.price, 0).toFixed(2)] })] });
}
export function ProductConfigurator({ name, finishes, sizes, price, onAdd }) {
    const [finish, set] = useState(finishes[0]), [size, pick] = useState(sizes[0]), [count, change] = useState(1);
    return _jsxs("section", { className: box, children: [_jsx("strong", { children: name }), _jsx("select", { "aria-label": "Finish", onChange: e => set(e.target.value), children: finishes.map(f => _jsx("option", { children: f }, f)) }), _jsx("select", { "aria-label": "Size", onChange: e => pick(e.target.value), children: sizes.map(s => _jsx("option", { children: s }, s)) }), _jsx(Quantity, { value: count, change: change, label: name }), _jsxs(Button, { disabled: !finish || !size, onClick: () => onAdd(finish, size, count), children: ["Add \u00B7 ", (count * price).toFixed(2)] })] });
}
function CartRows({ items, onChange }) {
    return _jsx(_Fragment, { children: items.map((line, i) => _jsxs("div", { className: row, children: [line.name, _jsx(Quantity, { value: line.quantity, label: line.name, change: quantity => onChange(items.map((item, n) => n === i ? { ...item, quantity } : item)) }), (line.price * line.quantity).toFixed(2)] }, i)) });
}
export function CheckoutSummary({ initialItems, deliveryFee, onCheckout }) {
    const [items, set] = useState(initialItems), [delivery, toggle] = useState(false);
    return _jsxs("section", { className: box, children: [_jsx(CartRows, { items: items, onChange: set }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: delivery, onChange: () => toggle(!delivery) }), " Delivery \u00B7 ", deliveryFee.toFixed(2)] }), _jsxs("output", { children: ["Total ", (total(items) + (delivery ? deliveryFee : 0)).toFixed(2)] }), _jsx(Button, { disabled: !items.length, onClick: () => onCheckout(items, delivery), children: "Checkout" })] });
}
export function OrderHistory({ initialItems }) {
    const [items, set] = useState(initialItems), [history, add] = useState([]);
    return _jsxs("section", { className: box, children: [_jsx(CartRows, { items: items, onChange: set }), _jsx(Button, { disabled: !items.length, onClick: () => add([items, ...history]), children: "Save order" }), history.map((order, i) => _jsxs("details", { children: [_jsxs("summary", { children: ["Order ", history.length - i, " \u00B7 ", total(order).toFixed(2)] }), order.map(item => _jsxs("p", { children: [item.quantity, " \u00D7 ", item.name] }, item.name))] }, history.length - i))] });
}
export function PlanComparison({ plans, onSelect }) {
    const [annual, set] = useState(false);
    return _jsxs("section", { className: box, children: [_jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: annual, onChange: () => set(!annual) }), " Annual pricing"] }), _jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: plans.map(p => _jsxs("article", { className: box, children: [_jsx("h3", { children: p.name }), _jsxs("strong", { children: [annual ? p.annual : p.monthly, " / ", annual ? "year" : "month"] }), _jsx("ul", { children: p.features.map(f => _jsx("li", { children: f }, f)) }), onSelect && _jsxs(Button, { onClick: () => onSelect(p.name, annual), children: ["Choose ", p.name] })] }, p.name)) })] });
}
export function BillingPanel({ plans, methods, history, onConfirm }) {
    const [index, set] = useState(0), [method, choose] = useState(methods[0]);
    const plan = plans[index];
    return _jsxs("section", { className: box, children: [_jsx("select", { "aria-label": "Plan", onChange: e => set(+e.target.value), children: plans.map((p, i) => _jsx("option", { value: i, children: p.name }, p.name)) }), _jsx("select", { "aria-label": "Payment method", onChange: e => choose(e.target.value), children: methods.map(m => _jsx("option", { children: m }, m)) }), _jsxs("output", { children: ["Next bill ", plan?.cost.toFixed(2)] }), _jsx(Button, { disabled: !plan || !method, onClick: () => onConfirm(plan.name, method), children: "Confirm plan" }), _jsxs("details", { children: [_jsx("summary", { children: "Billing history" }), history.map(h => _jsx("p", { children: h }, h))] })] });
}
export function TransactionSummary({ entries }) {
    const [filter, set] = useState("");
    const categories = [...new Set(entries.map(e => e.category))];
    const shown = entries.filter(e => !filter || e.category === filter);
    return _jsxs("section", { className: box, children: [_jsxs("h3", { children: ["Balance ", entries.reduce((sum, e) => sum + e.amount, 0).toFixed(2)] }), _jsxs("select", { "aria-label": "Category", onChange: e => set(e.target.value), children: [_jsx("option", { value: "", children: "All transactions" }), categories.map(c => _jsx("option", { children: c }, c))] }), shown.map((entry, i) => _jsxs("p", { children: [entry.name, " \u00B7 ", entry.amount.toFixed(2)] }, i)), _jsxs("output", { children: ["Spending ", shown.reduce((sum, e) => sum + Math.max(0, -e.amount), 0).toFixed(2)] })] });
}
export function ReviewBoard({ initialReviews, onReview }) {
    const [reviews, set] = useState(initialReviews), [filter, choose] = useState(0);
    const ratings = [5, 4, 3, 2, 1].map(n => _jsxs("option", { value: n, children: [n, " stars"] }, n));
    return _jsxs("section", { className: box, children: [_jsxs("select", { "aria-label": "Filter ratings", value: filter, onChange: e => choose(+e.target.value), children: [_jsx("option", { value: "0", children: "All ratings" }), ratings] }), reviews.filter(r => !filter || r.stars === filter).map((r, i) => _jsxs("p", { children: [r.stars, " / 5 \u00B7 ", r.body] }, i)), _jsxs("form", { className: row, onSubmit: e => { e.preventDefault(); const data = new FormData(e.currentTarget), stars = Number(data.get("stars")), body = String(data.get("body")).trim(); if (!body)
                    return; set([{ stars, body }, ...reviews]); choose(0); onReview?.(stars, body); e.currentTarget.reset(); }, children: [_jsx("select", { "aria-label": "Rating", name: "stars", children: ratings }), _jsx("input", { "aria-label": "Review", required: true, name: "body" }), _jsx(Button, { children: "Submit review" })] })] });
}
