import * as React from "react";
export interface LuminousTypeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    baseOpacity?: number;
    radius?: number;
    aspect?: number;
    softness?: number;
    tint?: string;
    idle?: "drift" | "center" | "none";
    driftSpeed?: number;
    clickToReveal?: boolean;
    interactive?: boolean;
    maxWidth?: string;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: string;
    lineHeight?: number;
    align?: "left" | "center" | "right";
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    lightsRef?: React.Ref<{
        lightsOn: () => void;
        lightsOff: () => void;
    }>;
}
/** Reveal dimmed real text through a soft, pointer-tracking spotlight. */
export declare function LuminousType({ text, baseOpacity, radius, aspect, softness, tint, idle, driftSpeed, clickToReveal, interactive, maxWidth, fontSize, fontWeight, letterSpacing, lineHeight, align, as, lightsRef, className, style, ...props }: LuminousTypeProps): React.JSX.Element;
