// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Spectrum UI — BeamCard
 *
 * A card wrapped in an animated border beam from `border-beam` (Jakub Antalík,
 * MIT, https://libraries.dev/beam). The beam either travels around the edge
 * (rotate family) or breathes (pulse family), in four palettes, and reads the
 * card's own border radius so it always hugs the corners. This wrapper adds a
 * ready-made card surface with an eyebrow, title, description and slot, plus
 * class-based dark/light detection so the beam matches a `.dark` theme.
 *
 * Dependencies: border-beam, @/lib/utils
 *
 * @example
 * <BeamCard eyebrow="Pro" title="Unlimited projects" description="…" />
 */
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BorderBeam } from 'border-beam';
import { cn } from "../../lib/utils.js";
import { useSurfaceTheme } from "./use-surface-theme.js";
export function BeamCard({ eyebrow, title, description, children, size = 'md', colorVariant = 'colorful', theme = 'auto', active = true, strength = 1, className, }) {
    const resolved = useSurfaceTheme(theme);
    return (_jsx(BorderBeam, { size: size, colorVariant: colorVariant, theme: resolved, active: active, strength: strength, className: "w-full", children: _jsxs("div", { className: cn(
            // pulse-outside rides on this 1px border as its idle hairline
            'w-full rounded-2xl border border-black/10 bg-white p-6 dark:border-white/12 dark:bg-neutral-950', className), children: [eyebrow && (_jsx("p", { className: "font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-neutral-500 dark:text-neutral-400", children: eyebrow })), title && (_jsx("h3", { className: "mt-2 text-[17px] font-semibold leading-6 tracking-[-0.01em] text-neutral-900 dark:text-neutral-100", children: title })), description && (_jsx("p", { className: "mt-1.5 text-sm leading-6 text-neutral-500 dark:text-neutral-400", children: description })), children && _jsx("div", { className: "mt-5", children: children })] }) }));
}
