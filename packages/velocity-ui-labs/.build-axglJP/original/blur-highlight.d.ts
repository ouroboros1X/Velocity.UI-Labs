import * as React from "react";
export interface BlurHighlightProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    children: string;
    highlightedBits?: string[];
    highlightColor?: string;
    highlightTextColor?: string;
    variant?: "block" | "marker" | "underline";
    highlightRadius?: number | string;
    highlightPadding?: number | string;
    blurAmount?: number;
    inactiveOpacity?: number;
    blurDelay?: number;
    blurDuration?: number;
    stagger?: number;
    highlightDelay?: number;
    highlightDuration?: number;
    highlightStagger?: number;
    highlightDirection?: "left" | "right" | "top" | "bottom";
    viewportOptions?: {
        once?: boolean;
        amount?: number;
        margin?: string;
    };
    hoverFocus?: number;
    fontSize?: number | string;
    fontWeight?: number | string;
    lineHeight?: number | string;
    align?: "left" | "center" | "right" | "justify";
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "blockquote";
}
/** Reveal a text passage from blur and sweep a highlight over selected phrases. */
export declare function BlurHighlight({ children, highlightedBits, highlightColor, highlightTextColor, variant, highlightRadius, highlightPadding, blurAmount, inactiveOpacity, blurDelay, blurDuration, stagger, highlightDelay, highlightDuration, highlightStagger, highlightDirection, viewportOptions, hoverFocus, fontSize, fontWeight, lineHeight, align, as, className, style, ...props }: BlurHighlightProps): React.JSX.Element;
