/**
 * Spectrum UI — MorphButton
 *
 * A multi-state async action button. Clicking runs your action while the pill
 * morphs its width to fit each state's content: a rotating arc spinner while
 * loading, an emerald check that draws in on success, or a rose X with a tight
 * shake on error — then it melts back to idle. Works controlled or
 * uncontrolled, honors prefers-reduced-motion, and announces every state to
 * screen readers via a polite live region.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <MorphButton onAction={() => saveChanges()}>Save changes</MorphButton>
 */
import React from "react";
export type MorphButtonState = "idle" | "loading" | "success" | "error";
export interface MorphButtonProps {
    /** Idle content of the button — usually a short action label */
    children: React.ReactNode;
    /**
     * Async work to run on click when uncontrolled. The button shows loading
     * while the promise is pending, success when it resolves, error when it
     * throws, then auto-resets to idle after resetDelay
     */
    onAction?: () => Promise<void> | void;
    /**
     * Controlled state. When provided the internal machine is bypassed and the
     * button renders exactly this state
     */
    state?: MorphButtonState;
    /** Click handler; fires on idle clicks in both modes */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /** Label rendered next to the spinner while loading; spinner-only if omitted */
    loadingLabel?: string;
    /** Label shown next to the check in the success state. Default "Done" */
    successLabel?: string;
    /** Label shown next to the X in the error state. Default "Failed" */
    errorLabel?: string;
    /** Milliseconds success/error is held before auto-resetting. Default 1800 */
    resetDelay?: number;
    /** Visual size of the button. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    className?: string;
}
export declare function MorphButton({ children, onAction, state: stateProp, onClick, loadingLabel, successLabel, errorLabel, resetDelay, size, disabled, className, }: MorphButtonProps): React.JSX.Element;
