/**
 * Spectrum UI — PasswordStrengthInput
 *
 * A password input with an animated strength meter and requirements
 * checklist. Typing fills a four-segment meter sequentially with a spring,
 * the strength label crossfades between "Too weak" and "Strong", and each
 * satisfied rule draws a check into an emerald circle. Includes an eye
 * visibility toggle, works controlled or uncontrolled, honors
 * prefers-reduced-motion, and announces strength changes politely to
 * screen readers.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <PasswordStrengthInput onValueChange={(value) => setPassword(value)} />
 */
import React from "react";
export interface PasswordRule {
    /** Human-readable requirement shown in the checklist */
    label: string;
    /** Returns true when the current value satisfies the rule */
    test: (value: string) => boolean;
}
export interface PasswordStrengthInputProps {
    /** Controlled value. Leave undefined for uncontrolled usage */
    value?: string;
    /** Initial value when uncontrolled. Default "" */
    defaultValue?: string;
    /** Fires with the next value on every keystroke */
    onValueChange?: (value: string) => void;
    /** Rules scored by the meter and listed in the checklist */
    rules?: PasswordRule[];
    /** Render the requirements checklist. Default true */
    showChecklist?: boolean;
    /** Render the strength meter and label. Default true */
    showMeter?: boolean;
    /** Placeholder of the input. Default "Enter password" */
    placeholder?: string;
    /** Id of the input element */
    id?: string;
    /** Name of the input element */
    name?: string;
    /** Autocomplete hint of the input. Default "new-password" */
    autoComplete?: string;
    /** Disables the input and the visibility toggle */
    disabled?: boolean;
    /** Forwarded to the input element */
    onFocus?: React.FocusEventHandler<HTMLInputElement>;
    /** Forwarded to the input element */
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
    /** Additional classes merged onto the wrapper */
    className?: string;
}
export declare const DEFAULT_RULES: PasswordRule[];
export declare function PasswordStrengthInput({ value: valueProp, defaultValue, onValueChange, rules, showChecklist, showMeter, placeholder, id, name, autoComplete, disabled, onFocus, onBlur, className, }: PasswordStrengthInputProps): React.JSX.Element;
