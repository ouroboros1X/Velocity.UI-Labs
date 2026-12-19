import * as React from "react";
export interface StaggeredTextProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    segmentBy?: "chars" | "words" | "lines";
    separator?: string;
    delay?: number;
    duration?: number;
    direction?: "top" | "bottom" | "left" | "right";
    staggerDirection?: "forward" | "reverse" | "center";
    blur?: boolean;
    threshold?: number;
    rootMargin?: string;
    exitOnScrollOut?: boolean;
    respectReducedMotion?: boolean;
    as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    onAnimationComplete?: () => void;
    onExitComplete?: () => void;
}
/** Reveal selectable text in a configurable character, word, or line sequence. */
export declare function StaggeredText({ text, segmentBy, separator, delay, duration, direction, staggerDirection, blur, threshold, rootMargin, exitOnScrollOut, respectReducedMotion, as, onAnimationComplete, onExitComplete, className, style, ...props }: StaggeredTextProps): React.JSX.Element;
