/**
 * Spectrum UI — UndoPill
 *
 * An inline undo pill with a draining countdown ring. When opened it springs
 * in from below, drains an SVG ring over the given duration while counting
 * the remaining seconds, and fires onExpire when time runs out. Hovering or
 * focusing the pill pauses the countdown; clicking Undo (or pressing Escape
 * while focus is within) fires onUndo and exits with a quick bounce. Honors
 * prefers-reduced-motion and announces itself politely to screen readers.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <UndoPill
 *   open={open}
 *   label="Message deleted"
 *   onUndo={() => restore()}
 *   onExpire={() => commit()}
 * />
 */
import React from "react";
export interface UndoPillProps {
    /** Controls whether the pill is shown. Fully controlled */
    open: boolean;
    /** Message shown inside the pill. Default "Deleted" */
    label?: string;
    /** Countdown length in seconds. Default 5 */
    duration?: number;
    /** Fires when the Undo button is clicked or Escape is pressed within */
    onUndo: () => void;
    /** Fires once when the countdown completes */
    onExpire: () => void;
    /** Pause the countdown while hovered or focused. Default true */
    pauseOnHover?: boolean;
    /** Text of the undo button. Default "Undo" */
    undoLabel?: string;
    /** Additional classes merged with the default pill styles */
    className?: string;
}
export declare function UndoPill({ open, label, duration, onUndo, onExpire, pauseOnHover, undoLabel, className, }: UndoPillProps): React.JSX.Element;
