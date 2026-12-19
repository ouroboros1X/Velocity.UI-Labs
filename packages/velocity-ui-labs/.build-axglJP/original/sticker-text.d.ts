import * as React from "react";
export interface StickerTextImage {
    src: string;
    backSrc?: string;
    alt?: string;
}
export interface StickerTextProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    stickers?: readonly (string | StickerTextImage)[];
    target?: "last" | "all";
    stickerSize?: number;
    handScale?: number;
    maxStickers?: number;
    peelDelay?: number;
    peelInterval?: number;
    gravity?: number;
    wind?: number;
    curl?: number;
    theme?: "auto" | "light" | "dark";
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    fontSize?: number | string;
    fontWeight?: number;
    letterSpacing?: string;
    lineHeight?: number;
    align?: "left" | "center" | "right";
    color?: string;
}
/** Place image or emoji stickers on a phrase and let them peel away with paper-like motion. */
export declare function StickerText({ text, stickers, target, stickerSize, handScale, maxStickers, peelDelay, peelInterval, gravity, wind, curl, theme, as, fontSize, fontWeight, letterSpacing, lineHeight, align, color, className, style, onPointerMove, onPointerLeave, onClick, onKeyDown, ...props }: StickerTextProps): React.JSX.Element;
