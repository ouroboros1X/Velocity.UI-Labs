// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — BeamSearch
 *
 * A search bar whose bottom edge lights up with a traveling beam while it has
 * focus, using the `line` preset of `border-beam` (Jakub Antalík, MIT,
 * https://libraries.dev/beam). The beam fades in on focus and out on blur via
 * the library's `active` prop, so idle bars stay quiet. Controlled or
 * uncontrolled value, Escape clears, and class-based dark/light detection.
 *
 * Dependencies: border-beam, lucide-react, @/lib/utils
 *
 * @example
 * <BeamSearch placeholder="Search components…" onChange={setQuery} />
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { BorderBeam } from 'border-beam';
import { Search, X } from 'lucide-react';
import { cn } from "../../lib/utils.js";
import { useSurfaceTheme } from "./use-surface-theme.js";
export function BeamSearch({ value, defaultValue = '', onChange, onSubmit, placeholder = 'Search…', alwaysOn = false, colorVariant = 'colorful', theme = 'auto', trailing, className, }) {
    const resolved = useSurfaceTheme(theme);
    const [inner, setInner] = React.useState(defaultValue);
    const [focused, setFocused] = React.useState(false);
    const inputRef = React.useRef(null);
    const current = value ?? inner;
    const update = (next) => {
        if (value === undefined)
            setInner(next);
        onChange?.(next);
    };
    return (_jsx(BorderBeam, { size: "line", colorVariant: colorVariant, theme: resolved, active: alwaysOn || focused, className: cn('w-full', className), children: _jsxs("label", { className: cn('flex h-12 w-full items-center gap-3 rounded-xl border border-black/10 bg-white px-3.5 transition-colors dark:border-white/12 dark:bg-neutral-950', focused && 'border-black/20 dark:border-white/20'), children: [_jsx(Search, { className: "size-4 shrink-0 text-neutral-400", "aria-hidden": true }), _jsx("input", { ref: inputRef, type: "search", value: current, placeholder: placeholder, onChange: (event) => update(event.target.value), onFocus: () => setFocused(true), onBlur: () => setFocused(false), onKeyDown: (event) => {
                        if (event.key === 'Enter')
                            onSubmit?.(current);
                        if (event.key === 'Escape')
                            update('');
                    }, className: "min-w-0 flex-1 bg-transparent text-[15px] text-neutral-900 outline-hidden placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500 [&::-webkit-search-cancel-button]:hidden" }), current ? (_jsx("button", { type: "button", "aria-label": "Clear", onMouseDown: (event) => event.preventDefault(), onClick: () => {
                        update('');
                        inputRef.current?.focus();
                    }, className: "flex size-6 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-black/5 hover:text-neutral-700 dark:hover:bg-white/8 dark:hover:text-neutral-200", children: _jsx(X, { className: "size-3.5" }) })) : (trailing)] }) }));
}
