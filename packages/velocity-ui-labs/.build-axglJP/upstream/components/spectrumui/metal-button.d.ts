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
import * as React from 'react';
import { type MetalFxPreset } from 'metal-fx';
import { type SurfaceTheme } from "./use-surface-theme.js";
export interface MetalButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
    /** Metal palette. Default "chromatic" */
    preset?: MetalFxPreset;
    /** "auto" follows a `.dark`/`.light` class on <html>, then the OS. Default "auto" */
    theme?: SurfaceTheme;
    /** Ring intensity 0–1. Default 1 */
    strength?: number;
    /** Pill height and type size. Default "md" */
    size?: 'sm' | 'md' | 'lg';
    /** Freeze the shader on its current frame */
    paused?: boolean;
    /** Classes for the inner button */
    className?: string;
    /** Classes for the MetalFx wrapper */
    wrapperClassName?: string;
}
export declare function MetalButton({ preset, theme, strength, size, paused, className, wrapperClassName, children, type, ...props }: MetalButtonProps): React.JSX.Element;
