import * as React from "react";
export interface GlitchTextProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: readonly string[];
    textColor?: string;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: number | string;
    lineHeight?: number | string;
    radius?: number;
    textAlign?: "left" | "center" | "right";
    autoFit?: boolean;
    fadeIn?: boolean;
    interactive?: boolean;
}
/** Split a phrase into lightweight glyphs and distort only those near the pointer. */
export declare function GlitchText({ text, colors, textColor, fontSize, fontWeight, letterSpacing, lineHeight, radius, textAlign, autoFit, fadeIn, interactive, className, style, onPointerMove, onPointerLeave, ...props }: GlitchTextProps): React.JSX.Element;
