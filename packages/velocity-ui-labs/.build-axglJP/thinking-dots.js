// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "./utils.js";
const KEYFRAMES = `
@keyframes su-dot { 0%, 60%, 100% { opacity: 0.25; transform: translateY(0) } 30% { opacity: 1; transform: translateY(-2px) } }
@keyframes su-bar-slide { 0% { transform: translateX(-100%) } 100% { transform: translateX(400%) } }
`;
export function ThinkingDots({ label = 'Assistant is thinking', variant = 'Dots', className, }) {
    return (_jsxs("div", { role: "status", "aria-label": label, className: cn('flex w-fit items-center gap-2.5 text-neutral-500 dark:text-neutral-400', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), variant === 'Dots' ? (_jsx("span", { "aria-hidden": true, className: "flex items-center gap-1", children: [0, 1, 2].map((index) => (_jsx("span", { className: "size-1.5 rounded-full bg-current motion-reduce:!animate-none", style: { animation: `su-dot 1.2s ease-in-out ${index * 160}ms infinite` } }, index))) })) : (_jsx("span", { "aria-hidden": true, className: "relative h-1 w-10 overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.09]", children: _jsx("span", { className: "absolute inset-y-0 w-1/4 rounded-full bg-current motion-reduce:!animate-none", style: { animation: 'su-bar-slide 1.1s ease-in-out infinite' } }) })), _jsx("span", { className: "text-[12.5px]", children: label })] }));
}
export default ThinkingDots;
