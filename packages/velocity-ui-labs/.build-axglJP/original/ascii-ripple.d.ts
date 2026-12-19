import * as React from "react";
export interface AsciiRippleHandle {
    drop: (x: number, y: number, strength?: number, radius?: number) => void;
    calm: () => void;
}
export interface AsciiRippleProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    chars?: string;
    color?: string;
    rippleColor?: string;
    troughColor?: string;
    backgroundColor?: string;
    fontSize?: number;
    lineHeight?: number;
    resolution?: number;
    speed?: number;
    damping?: number;
    viscosity?: number;
    dropStrength?: number;
    dropRadius?: number;
    dragStrength?: number;
    dragRadius?: number;
    rain?: number;
    rainStrength?: number;
    sensitivity?: number;
    slopeGain?: number;
    scramble?: number;
    scrambleSpeed?: number;
    interactive?: boolean;
    paused?: boolean;
    dpr?: number;
    rippleRef?: React.Ref<AsciiRippleHandle>;
}
/** Simulate a damped 2D ripple surface and translate wave height into ASCII ink. */
export declare function AsciiRipple({ text, chars, color, rippleColor, troughColor, backgroundColor, fontSize, lineHeight, resolution, speed, damping, viscosity, dropStrength, dropRadius, dragStrength, dragRadius, rain, rainStrength, sensitivity, slopeGain, scramble, scrambleSpeed, interactive, paused, dpr, rippleRef, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerLeave, onClick, ...props }: AsciiRippleProps): React.JSX.Element;
