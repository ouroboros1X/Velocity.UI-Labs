/**
 * Spectrum UI — ShareButton
 *
 * A share trigger that fans out into a row of action buttons. Opening springs
 * each action out from behind the trigger with a 30ms stagger while the share
 * icon morphs into an X; closing reverses the stagger. Ships an optional
 * copy-link action with emerald success feedback, tooltip labels on hover,
 * keyboard support (focus moves to the first action, Tab and arrow keys
 * cycle, Escape closes and restores focus) and honors prefers-reduced-motion
 * with a fade-only expansion.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <ShareButton
 *   copyValue="https://ui.spectrumhq.in"
 *   actions={[
 *     { icon: <Twitter size={15} />, label: "Share on X", onSelect: shareOnX },
 *   ]}
 * />
 */
import React from "react";
export interface ShareAction {
    /** Icon rendered inside the action button, e.g. a lucide icon element */
    icon: React.ReactNode;
    /** Tooltip text and accessible name of the action */
    label: string;
    /** Fires when the action is clicked */
    onSelect: () => void;
}
export interface ShareButtonProps {
    /** Custom actions fanned out after the built-in copy action. Default [] */
    actions?: ShareAction[];
    /** URL or text for the built-in copy-link first action; omit to hide it */
    copyValue?: string;
    /** Side the actions fan out toward. Default "right" */
    direction?: "left" | "right";
    /** Visual size of the trigger; actions are one step smaller. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Accessible name of the trigger. Default "Share" */
    label?: string;
    /** Collapse the row shortly after a custom action is selected. Default true */
    closeOnSelect?: boolean;
    /** Additional classes merged onto the root element */
    className?: string;
}
export declare function ShareButton({ actions, copyValue, direction, size, label, closeOnSelect, className, }: ShareButtonProps): React.JSX.Element;
