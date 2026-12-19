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
import * as React from 'react';
import { type BorderBeamColorVariant, type BorderBeamSize } from 'border-beam';
import { type SurfaceTheme } from "./use-surface-theme.js";
export interface BeamCardProps {
    /** Small mono label above the title */
    eyebrow?: string;
    title?: string;
    description?: string;
    /** Body content rendered under the description */
    children?: React.ReactNode;
    /** Beam family: "md" travels, "pulse-inner" breathes inside, "pulse-outside" blooms out. Default "md" */
    size?: Extract<BorderBeamSize, 'md' | 'sm' | 'pulse-inner' | 'pulse-outside'>;
    /** Palette: "colorful" | "ocean" | "sunset" | "mono". Default "colorful" */
    colorVariant?: BorderBeamColorVariant;
    /** "auto" follows a `.dark`/`.light` class on <html>, then the OS. Default "auto" */
    theme?: SurfaceTheme;
    /** Play or fade the beam out. Default true */
    active?: boolean;
    /** Beam intensity 0–1. Default 1 */
    strength?: number;
    /** Classes for the inner card */
    className?: string;
}
export declare function BeamCard({ eyebrow, title, description, children, size, colorVariant, theme, active, strength, className, }: BeamCardProps): React.JSX.Element;
