// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "./utils.js";
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
function Digit({ digit }) {
    return (_jsx("span", { className: "relative block h-[1em] w-[1ch] overflow-hidden", children: _jsx("span", { className: "absolute inset-x-0 top-0 flex flex-col transition-transform duration-[420ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none", style: { transform: `translateY(-${digit * 10}%)` }, children: DIGITS.map((d) => (_jsx("span", { className: "flex h-[1em] items-center justify-center leading-none", children: d }, d))) }) }));
}
export function PriceFigure({ value, currency = '$', decimals = 0, className }) {
    const negative = value < 0;
    const body = Math.abs(value).toFixed(decimals);
    const grouped = body.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const label = `${negative ? '−' : ''}${currency}${grouped}`;
    return (_jsxs("span", { className: cn('inline-flex leading-none tabular-nums', className), children: [_jsx("span", { className: "sr-only", children: label }), _jsxs("span", { "aria-hidden": true, className: "inline-flex", children: [negative && _jsx("span", { className: "flex h-[1em] items-center leading-none", children: "\u2212" }), currency && _jsx("span", { className: "flex h-[1em] items-center leading-none", children: currency }), grouped.split('').map((character, index) => /\d/.test(character) ? (_jsx(Digit, { digit: Number(character) }, `${index}-digit`)) : (_jsx("span", { className: "flex h-[1em] items-center leading-none", children: character }, `${index}-${character}`)))] })] }));
}
export default PriceFigure;
