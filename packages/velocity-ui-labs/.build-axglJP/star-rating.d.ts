/**
 * Spectrum UI — StarRating
 *
 * An animated star rating input. Hovering previews the rating with a spring
 * fill and a small scale wave around the pointer, clicking commits with a pop
 * and a tiny amber sparkle burst, and an optional rolling value label tracks
 * the current or previewed rating. Works controlled or uncontrolled, supports
 * fractional read-only display, honors prefers-reduced-motion, and exposes
 * radiogroup semantics with full keyboard support.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <StarRating showValue onValueChange={(value) => save(value)} />
 */
import React from "react";
export interface StarRatingProps {
    /** Controlled rating value. Leave undefined for uncontrolled usage */
    value?: number;
    /** Initial rating when uncontrolled. Default 0 */
    defaultValue?: number;
    /** Fires with the next rating on every commit */
    onValueChange?: (value: number) => void;
    /** Number of stars rendered. Default 5 */
    max?: number;
    /** Visual size of the stars. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Clicking the committed star clears the rating to 0. Default true */
    allowClear?: boolean;
    /** Display-only mode; supports fractional values like 4.3. Default false */
    readOnly?: boolean;
    /** Show a rolling "4/5" value label next to the stars. Default false */
    showValue?: boolean;
    /** Accessible name of the rating group. Default "Rating" */
    label?: string;
    className?: string;
}
export declare function StarRating({ value: valueProp, defaultValue, onValueChange, max, size, allowClear, readOnly, showValue, label, className, }: StarRatingProps): React.JSX.Element;
