/**
 * Spectrum UI — TextStates
 *
 * A status label that swaps its text in place: the old text exits up with a
 * touch of blur, the new one enters from below. The motion is the
 * "Text states swap" recipe from transitions.dev (Jakub Antalík) — its
 * namespaced `t-text-swap` CSS is embedded verbatim, including the
 * reduced-motion guard — and this component runs the recipe's three-phase
 * class sequence whenever the `text` prop changes. Drop it inside a button
 * for Save → Saving… → Saved.
 *
 * Dependencies: @/lib/utils
 *
 * @example
 * <TextStates text={saving ? "Saving…" : saved ? "Saved" : "Save"} />
 */
import * as React from 'react';
export interface TextStatesProps {
    /** Current text. Each change runs the exit/enter swap */
    text: string;
    /** Swap duration in ms (each phase). Default 150 */
    duration?: number;
    /** Travel distance in px. Default 4 */
    translateY?: number;
    /** Blur amount in px. Default 2 */
    blur?: number;
    className?: string;
}
export declare function TextStates({ text, duration, translateY, blur, className, }: TextStatesProps): React.JSX.Element;
