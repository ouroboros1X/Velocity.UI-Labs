/**
 * Spectrum UI — QuantityStepper
 *
 * An animated quantity input for carts and forms. A rounded pill holds a
 * minus button, a rolling value and a plus button. Changing the value rolls
 * the digits vertically in the direction of travel, pressing a button gives
 * it a quick squish, and pushing past min or max shakes the value with a
 * brief rose tint. Holding a button repeats the step with acceleration.
 * Works controlled or uncontrolled, honors prefers-reduced-motion, and is a
 * full keyboard-operable ARIA spinbutton.
 *
 * Dependencies: framer-motion, lucide-react, @/lib/utils
 *
 * @example
 * <QuantityStepper defaultValue={1} min={1} max={10} onValueChange={(qty) => update(qty)} />
 */
import React from "react";
export interface QuantityStepperProps {
    /** Controlled value. Leave undefined for uncontrolled usage */
    value?: number;
    /** Initial value when uncontrolled. Default 1 */
    defaultValue?: number;
    /** Fires with the next clamped value on every change */
    onValueChange?: (value: number) => void;
    /** Lowest allowed value. Default 0 */
    min?: number;
    /** Highest allowed value. Default 99 */
    max?: number;
    /** Amount added or removed per press. Default 1 */
    step?: number;
    /** Visual size of the stepper. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Disables pointer and keyboard interaction */
    disabled?: boolean;
    className?: string;
}
export declare function QuantityStepper({ value: valueProp, defaultValue, onValueChange, min, max, step, size, disabled, className, }: QuantityStepperProps): React.JSX.Element;
