import * as React from "react";
export interface GravityLettersHandle {
    collapse: (x?: number, y?: number) => void;
    rebuild: () => void;
}
export interface GravityLettersProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: readonly [string, string];
    fontSize?: number;
    fontWeight?: number;
    fontFamily?: string;
    grain?: "glyph" | "dot" | "square";
    charset?: string;
    grainSize?: number;
    grainScale?: number;
    gravity?: number;
    cut?: boolean;
    cutWidth?: number;
    throwForce?: number;
    clickToCollapse?: boolean;
    healDelay?: number;
    holdTime?: number;
    rebuild?: "sweep" | "rise" | "random";
    rebuildDuration?: number;
    quality?: number;
    paused?: boolean;
    grainRef?: React.Ref<GravityLettersHandle>;
}
/** Form a headline from canvas-sampled grains that fall, scatter, and return home. */
export declare function GravityLetters({ text, colors, fontSize, fontWeight, fontFamily, grain, charset, grainSize, grainScale, gravity, cut, cutWidth, throwForce, clickToCollapse, healDelay, holdTime, rebuild, rebuildDuration, quality, paused, grainRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onPointerLeave, onClick, onKeyDown, ...props }: GravityLettersProps): React.JSX.Element;
