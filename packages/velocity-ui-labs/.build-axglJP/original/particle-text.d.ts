import * as React from "react";
export interface ParticleTextProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: readonly string[];
    colorMode?: "gradient" | "random";
    fontSize?: number | string;
    fontFamily?: string;
    fontWeight?: number | string;
    letterSpacing?: string;
    lineHeight?: number;
    align?: "left" | "center" | "right";
    particleSize?: number;
    particleGap?: number;
    shape?: "square" | "circle";
    mouseRadius?: number;
    mouseStrength?: number;
    stir?: number;
    clickBurst?: boolean;
    sparkle?: number;
    friction?: number;
    ease?: number;
    intro?: boolean;
    backgroundColor?: string;
    interactive?: boolean;
}
/** Render live text as spring-returning particles pushed by pointer movement. */
export declare function ParticleText({ text, colors, colorMode, fontSize, fontFamily, fontWeight, letterSpacing, lineHeight, align, particleSize, particleGap, shape, mouseRadius, mouseStrength, stir, clickBurst, sparkle, friction, ease, intro, backgroundColor, interactive, className, style, onPointerMove, onPointerLeave, onClick, ...props }: ParticleTextProps): React.JSX.Element;
