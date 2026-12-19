/**
 * Spectrum UI — HoldToConfirmButton
 *
 * A press-and-hold confirmation button for destructive actions. Holding the
 * button (pointer, Space or Enter) fills a circular progress ring around the
 * icon; releasing early springs the ring back and nothing fires. Holding to
 * completion fires onConfirm exactly once, draws a check in with a spring pop,
 * staggers the label swap behind it, tints the button emerald and then resets
 * to idle. Honors prefers-reduced-motion and announces confirmation to screen
 * readers.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <HoldToConfirmButton onConfirm={() => deleteProject(id)} />
 */
import React from "react";
export interface HoldToConfirmButtonProps {
    /** Fires exactly once when the hold reaches completion */
    onConfirm: () => void;
    /** How long the button must be held, in milliseconds. Default 1200 */
    duration?: number;
    /** Idle label. Default "Hold to delete" */
    label?: string;
    /** Label shown after a completed hold. Default "Deleted" */
    confirmedLabel?: string;
    /** Replaces the default trash icon */
    icon?: React.ReactNode;
    /** Visual size of the button. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Milliseconds before resetting to idle after confirming; 0 stays confirmed. Default 1500 */
    resetDelay?: number;
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    className?: string;
}
export declare function HoldToConfirmButton({ onConfirm, duration, label, confirmedLabel, icon, size, resetDelay, disabled, className, }: HoldToConfirmButtonProps): React.JSX.Element;
