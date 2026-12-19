/**
 * Spectrum UI — AnimatedSwitch
 *
 * An iOS-quality toggle switch. Pressing stretches the knob toward the far
 * side (anchored to the side it currently sits on) and releasing springs it
 * back round; dragging carries the knob across the track and commits to the
 * nearest side on release, and a quick flick commits in the flick direction.
 * The track color crossfades, optional knob icons rotate through a crossfade,
 * and prefers-reduced-motion collapses everything to an instant jump. Works
 * controlled or uncontrolled and announces itself via role="switch".
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <AnimatedSwitch defaultChecked onCheckedChange={(checked) => save(checked)} />
 */
import React from "react";
export interface AnimatedSwitchProps {
    /** Controlled checked state. Leave undefined for uncontrolled usage */
    checked?: boolean;
    /** Initial checked state when uncontrolled. Default false */
    defaultChecked?: boolean;
    /** Fires with the next checked state whenever a toggle commits */
    onCheckedChange?: (checked: boolean) => void;
    /** Icon shown inside the knob while on; crossfades with offIcon on toggle */
    onIcon?: React.ReactNode;
    /** Icon shown inside the knob while off; crossfades with onIcon on toggle */
    offIcon?: React.ReactNode;
    /** Visual size of the switch. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    /** Accessible name of the switch. Default "Toggle" */
    label?: string;
    /** Additional classes merged with the default track styles */
    className?: string;
}
export declare function AnimatedSwitch({ checked: checkedProp, defaultChecked, onCheckedChange, onIcon, offIcon, size, disabled, label, className, }: AnimatedSwitchProps): React.JSX.Element;
