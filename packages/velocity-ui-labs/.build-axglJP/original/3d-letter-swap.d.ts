import * as React from "react";
export interface ThreeDLetterSwapProps extends React.HTMLAttributes<HTMLSpanElement> {
    text: string;
    direction?: "top" | "bottom";
    stagger?: number;
    duration?: number;
    playOnScroll?: boolean;
    onAnimationStart?: () => void;
    onAnimationComplete?: () => void;
}
/** A lightweight, original 3D glyph turn with staggered timing and accessible text. */
export declare function ThreeDLetterSwap({ text, direction, stagger, duration, playOnScroll, onAnimationStart, onAnimationComplete, onPointerEnter, className, style, ...props }: ThreeDLetterSwapProps): React.JSX.Element;
