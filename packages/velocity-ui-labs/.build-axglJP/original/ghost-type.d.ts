import * as React from "react";
export interface GhostTypeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    /** Text entered before the suggested completion. */
    value?: string;
    /** A complete candidate shown as a muted continuation. */
    suggestion?: string;
    /** Rotate through candidates while the control is idle. */
    suggestions?: string[];
    /** Reveal the base value one character at a time. */
    typeOnMount?: boolean;
    typingMs?: number;
    placeholder?: string;
    hint?: string;
    onAccept?: (value: string) => void;
}
/** A keyboard-friendly ghost completion field. Tab or click accepts the suggestion. */
export declare function GhostType({ value, suggestion, suggestions, typeOnMount, typingMs, placeholder, hint, onAccept, className, ...props }: GhostTypeProps): React.JSX.Element;
