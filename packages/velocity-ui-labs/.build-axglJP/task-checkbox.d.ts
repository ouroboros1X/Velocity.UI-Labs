/**
 * Spectrum UI — TaskCheckbox
 *
 * A deeply satisfying todo checkbox row. Checking fills the box with a snappy
 * spring, draws the check in, pops the box and fires a tiny confetti burst
 * while a strikethrough sweeps across the label; unchecking reverses quickly
 * with no fanfare. Works controlled or uncontrolled, honors
 * prefers-reduced-motion, and exposes real checkbox semantics via
 * role="checkbox" and aria-checked.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <TaskCheckbox
 *   label="Ship the changelog"
 *   description="Blocks the Friday release"
 *   onCheckedChange={(checked) => save(checked)}
 * />
 */
import React from "react";
export interface TaskCheckboxProps {
    /** Controlled checked state. Leave undefined for uncontrolled usage */
    checked?: boolean;
    /** Initial checked state when uncontrolled. Default false */
    defaultChecked?: boolean;
    /** Fires with the next checked state on every toggle */
    onCheckedChange?: (checked: boolean) => void;
    /** Task text next to the box; struck through while checked */
    label: React.ReactNode;
    /** Optional secondary line rendered under the label */
    description?: React.ReactNode;
    /** Visual size of the row. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    /** Additional classes merged onto the row wrapper */
    className?: string;
}
export declare function TaskCheckbox({ checked: checkedProp, defaultChecked, onCheckedChange, label, description, size, disabled, className, }: TaskCheckboxProps): React.JSX.Element;
