// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from "motion/react";
import { BookOpen, ChartNoAxesColumn, CircleHelp, CreditCard, FileText, MessagesSquare, } from "lucide-react";
import { cn } from "./utils.js";
export const PLANNING_NAV_ITEMS = [
    { icon: _jsx(FileText, {}), label: "Documents" },
    { icon: _jsx(CreditCard, {}), label: "Budget" },
    { icon: _jsx(ChartNoAxesColumn, {}), label: "Reports" },
];
export const SUPPORT_NAV_ITEMS = [
    { icon: _jsx(CircleHelp, {}), label: "Help Center" },
    { icon: _jsx(BookOpen, {}), label: "Docs" },
    { icon: _jsx(MessagesSquare, {}), label: "Contact Us" },
];
export function NavListCard({ title = "Planning", items = PLANNING_NAV_ITEMS, className, }) {
    return (_jsxs("div", { className: cn("w-full rounded-[16px] bg-white pb-2 pt-4", "shadow-[0_0_0_1px_rgba(10,10,10,0.05),0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)]", "dark:bg-neutral-950 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_1px_3px_0_rgba(0,0,0,0.5)]", className), children: [_jsx("p", { className: "px-5 text-xs font-medium leading-4 text-foreground/70", children: title }), _jsx("ul", { className: "mt-2 space-y-1 px-2", children: items.map((item) => {
                    const inner = (_jsxs(motion.span, { whileHover: { x: 2 }, whileTap: { scale: 0.98 }, transition: { type: "spring", bounce: 0.4, duration: 0.3 }, className: "flex h-8 items-center gap-2 rounded-full px-2.5 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900", children: [item.icon ? (_jsx("span", { className: "flex shrink-0 text-foreground [&_svg]:h-4 [&_svg]:w-4", children: item.icon })) : null, _jsx("span", { className: "truncate text-sm leading-5 text-foreground", children: item.label })] }));
                    return (_jsx("li", { children: item.href ? (_jsx("a", { href: item.href, className: "block", children: inner })) : (_jsx("button", { type: "button", className: "block w-full text-left", children: inner })) }, item.label));
                }) })] }));
}
