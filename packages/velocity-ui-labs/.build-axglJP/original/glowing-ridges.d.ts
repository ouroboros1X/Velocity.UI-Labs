import * as React from "react";
export interface GlowingRidgesProps extends React.HTMLAttributes<HTMLDivElement> {
    width?: number | string;
    height?: number | string;
    colorA?: string;
    colorB?: string;
    colorC?: string;
    backgroundColor?: string;
    blend?: "add" | "ink";
    theme?: "auto" | "light" | "dark";
    layers?: number;
    detail?: number;
    turbulence?: number;
    zoom?: number;
    shiftX?: number;
    shiftY?: number;
    ridgeFrequency?: number;
    ridgePhase?: number;
    density?: number;
    flowSpeed?: number;
    churnSpeed?: number;
    swirl?: number;
    sharpness?: number;
    exposure?: number;
    gain?: number;
    colorCycle?: number;
    rotation?: number;
    grain?: number;
    opacity?: number;
    cursorInteraction?: boolean;
    cursorIridescence?: number;
    dpr?: number;
    paused?: boolean;
    children?: React.ReactNode;
}
/** Original, layered iridescent ridge field inspired by folded silk and mineral film. */
export declare function GlowingRidges({ colorA, colorB, colorC, backgroundColor, blend, theme, layers, detail, turbulence, zoom, shiftX, shiftY, ridgeFrequency, ridgePhase, density, flowSpeed, churnSpeed, swirl, sharpness, exposure, gain, colorCycle, rotation, grain, opacity, cursorInteraction, cursorIridescence, dpr, paused, width, height, className, style, children, onPointerMove, onPointerLeave, ...props }: GlowingRidgesProps): React.JSX.Element;
