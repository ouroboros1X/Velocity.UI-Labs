/**
 * Spectrum UI — MetalPromptBar
 *
 * An AI prompt bar whose send button wears a live liquid-metal ring painted by
 * `metal-fx` (Jakub Antalík, MIT, https://metal.jakubantalik.com). The chips
 * beside it are passed to MetalFx as reflection targets, so in dark mode they
 * pick up a soft mirrored glint of the ring — the composer from the metal-fx
 * showcase, wired for React state: auto-growing textarea, Enter to send,
 * Shift+Enter for newlines, and a disabled send state while empty.
 *
 * Dependencies: metal-fx, lucide-react, @/lib/utils
 *
 * @example
 * <MetalPromptBar onSubmit={(text) => ask(text)} />
 */
import * as React from 'react';
import { type MetalFxPreset } from 'metal-fx';
import { type SurfaceTheme } from "./use-surface-theme.js";
export interface MetalPromptBarProps {
    /** Placeholder for the empty composer. Default "Build anything…" */
    placeholder?: string;
    /** Pills shown bottom-left; each one reflects the metal ring in dark mode. Default ["Agent", "Auto"] */
    chips?: string[];
    /** Metal palette for the send ring. Default "chromatic" */
    preset?: MetalFxPreset;
    /** "auto" follows a `.dark`/`.light` class on <html>, then the OS. Default "auto" */
    theme?: SurfaceTheme;
    /** Fires with the trimmed text on Enter or the send button; the field clears afterwards */
    onSubmit?: (text: string) => void;
    /** Fires when a chip is clicked */
    onChipClick?: (chip: string) => void;
    /** Max textarea rows before it scrolls. Default 6 */
    maxRows?: number;
    className?: string;
}
export declare function MetalPromptBar({ placeholder, chips, preset, theme, onSubmit, onChipClick, maxRows, className, }: MetalPromptBarProps): React.JSX.Element;
