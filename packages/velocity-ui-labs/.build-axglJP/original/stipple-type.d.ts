import * as React from "react";
export interface StippleTypeHandle {
    drop: (x: number, y: number, size?: number) => void;
    stir: (from: [number, number], to: [number, number], duration?: number) => void;
    replay: () => void;
}
export interface StippleTypeProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: readonly [string, string];
    baseColor?: string;
    bandSize?: number;
    waviness?: number;
    grain?: number;
    grainSize?: number;
    dotSize?: number;
    current?: number;
    fontSize?: number;
    fontWeight?: number;
    letterSpacing?: string;
    lineHeight?: number;
    stirStrength?: number;
    stirRadius?: number;
    dropInk?: boolean;
    dropSize?: number;
    viscosity?: number;
    memory?: number;
    intro?: boolean;
    introDuration?: number;
    interactive?: boolean;
    paused?: boolean;
    quality?: number;
    stippleRef?: React.Ref<StippleTypeHandle>;
}
/** Draw a slow marbled ink field inside a stippled headline and stir it with pointer input. */
export declare function StippleType({ text, colors, baseColor, bandSize, waviness, grain, grainSize, dotSize, current, fontSize, fontWeight, letterSpacing, lineHeight, stirStrength, stirRadius, dropInk, dropSize, viscosity, memory, intro, introDuration, interactive, paused, quality, stippleRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onPointerLeave, onClick, ...props }: StippleTypeProps): React.JSX.Element;
