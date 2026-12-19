/**
 * Spectrum UI — NotificationBell
 *
 * A bell icon button micro-interaction. When the unread count increases the
 * bell swings from its hinge like a settling pendulum while the clapper
 * wiggles the opposite way in phase, and a rose badge springs in and rolls
 * its count like an odometer. A dot mode swaps the number for an indicator
 * that pings once per increase. Honors prefers-reduced-motion and announces
 * unread changes to screen readers.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <NotificationBell count={3} onClick={() => openInbox()} />
 */
import React from "react";
export interface NotificationBellProps {
    /** Number of unread notifications. Default 0 */
    count?: number;
    /** Counts above this render as "max+". Default 99 */
    max?: number;
    /** Show a small pinging dot instead of the numeric badge. Default false */
    dot?: boolean;
    /** Play the ring swing once when the component mounts. Default false */
    ringOnMount?: boolean;
    /** Click handler for the bell button */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /** Visual size of the button. Default "md" */
    size?: "sm" | "md" | "lg";
    className?: string;
}
export declare function NotificationBell({ count, max, dot, ringOnMount, onClick, size, className, }: NotificationBellProps): React.JSX.Element;
