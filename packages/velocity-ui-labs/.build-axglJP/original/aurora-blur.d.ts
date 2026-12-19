import * as React from "react";
export interface AuroraBand {
    color: string;
    speed?: number;
    intensity?: number;
}
export interface AuroraSkyLayer {
    color: string;
    blend?: number;
}
export interface AuroraBlurProps extends React.HTMLAttributes<HTMLDivElement> {
    layers?: readonly AuroraBand[];
    skyLayers?: readonly AuroraSkyLayer[];
    speed?: number;
    noiseScale?: number;
    movementX?: number;
    movementY?: number;
    verticalFade?: number;
    bloomIntensity?: number;
    brightness?: number;
    saturation?: number;
    theme?: "auto" | "light" | "dark";
    backgroundColor?: string;
    curtains?: number;
    stars?: number;
    grain?: number;
    opacity?: number;
    cursorInteraction?: boolean;
    cursorGlow?: number;
    cursorWarp?: number;
    cursorRadius?: number;
    paused?: boolean;
    dpr?: number;
    width?: number | string;
    height?: number | string;
    children?: React.ReactNode;
}
/** A blurred aurora sky made from drifting light bands, soft sky tints and optional cursor stirring. */
export declare function AuroraBlur({ layers, skyLayers, speed, noiseScale, movementX, movementY, verticalFade, bloomIntensity, brightness, saturation, theme, backgroundColor, curtains, stars, grain, opacity, cursorInteraction, cursorGlow, cursorWarp, cursorRadius, paused, dpr, width, height, className, style, children, onPointerMove, onPointerLeave, ...props }: AuroraBlurProps): React.JSX.Element;
