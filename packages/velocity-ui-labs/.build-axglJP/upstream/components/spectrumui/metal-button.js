// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — MetalButton
 *
 * A pill button framed by a real-time liquid-metal ring. The ring is painted by
 * `metal-fx` (Jakub Antalík, MIT, https://metal.jakubantalik.com): one shared
 * WebGL shader drives every instance on the page, pauses offscreen and renders
 * a transparent placeholder on the server. This wrapper adds the button
 * surface, sizes, and class-based dark/light detection so the ring matches a
 * shadcn-style `.dark` theme instead of only the OS preference.
 *
 * Dependencies: metal-fx, @/lib/utils, @/components/spectrumui/use-surface-theme
 *
 * @example
 * <MetalButton preset="gold">Upgrade to Pro</MetalButton>
 */
'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { MetalFx } from 'metal-fx';
import { cn } from "../../lib/utils.js";
import { useSurfaceTheme } from "./use-surface-theme.js";
const SIZE = {
    sm: 'h-9 px-4 text-[13px]',
    md: 'h-11 px-5 text-[15px]',
    lg: 'h-13 px-7 text-base',
};
export function MetalButton({ preset = 'chromatic', theme = 'auto', strength = 1, size = 'md', paused = false, className, wrapperClassName, children, type = 'button', ...props }) {
    const resolved = useSurfaceTheme(theme);
    return (_jsx(MetalFx, { variant: "button", preset: preset, theme: resolved, strength: strength, paused: paused, className: cn('inline-flex', wrapperClassName), children: _jsx("button", { type: type, className: cn('inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[transform,background-color] duration-200 ease-out', 
            // metal-fx keeps the host fill transparent so the ring frames the page surface; only the label carries the theme
            'text-neutral-900 hover:opacity-80 active:scale-[0.97] dark:text-white', 'focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-60', SIZE[size], className), ...props, children: children }) }));
}
