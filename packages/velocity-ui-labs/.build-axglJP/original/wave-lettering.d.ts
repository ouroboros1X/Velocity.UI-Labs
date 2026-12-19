import * as React from "react";
export interface WaveLetteringProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: [string, string];
    backgroundColor?: string;
    rows?: number;
    glyphSize?: number;
    amplitude?: number;
    wavelength?: number;
    speed?: number;
    direction?: number;
    horizon?: number;
    focusDepth?: number;
    focusRange?: number;
    depthOfField?: number;
    flow?: number;
    fog?: number;
    interactive?: boolean;
    hoverFocus?: boolean;
    clickStrum?: boolean;
    strumStrength?: number;
    sustain?: number;
    paused?: boolean;
}
/** A lightweight animated text sea with wave swells, depth focus, and click strums. */
export declare function WaveLettering({ text, colors, backgroundColor, rows, glyphSize, amplitude, wavelength, speed, direction, horizon, focusDepth, focusRange, depthOfField, flow, fog, interactive, hoverFocus, clickStrum, strumStrength, sustain, paused, className, style, onPointerMove, onPointerLeave, onClick, children, ...props }: WaveLetteringProps): React.JSX.Element;
