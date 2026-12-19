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
import * as React from 'react';
import { type BorderBeamColorVariant } from 'border-beam';
import { type SurfaceTheme } from "./use-surface-theme.js";
export interface BeamSearchProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    /** Fires on Enter with the current value */
    onSubmit?: (value: string) => void;
    placeholder?: string;
    /** Keep the beam running even without focus. Default false */
    alwaysOn?: boolean;
    /** Palette: "colorful" | "ocean" | "sunset" | "mono". Default "colorful" */
    colorVariant?: BorderBeamColorVariant;
    /** "auto" follows a `.dark`/`.light` class on <html>, then the OS. Default "auto" */
    theme?: SurfaceTheme;
    /** Right-hand slot, e.g. a keyboard hint */
    trailing?: React.ReactNode;
    className?: string;
}
export declare function BeamSearch({ value, defaultValue, onChange, onSubmit, placeholder, alwaysOn, colorVariant, theme, trailing, className, }: BeamSearchProps): React.JSX.Element;
