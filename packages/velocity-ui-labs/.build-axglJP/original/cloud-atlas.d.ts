import * as React from "react";
export interface CloudFieldProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Legacy cloud highlight color; colors takes priority. */
    color?: string;
    colors?: readonly [string, string];
    backgroundColor?: string;
    anchor?: "bottom" | "top";
    /** Fraction of the frame reached by the cloud bank, not CSS height. */
    height?: number;
    coverage?: number;
    density?: number;
    scale?: number;
    towers?: number;
    opacity?: number;
    wind?: number;
    billow?: number;
    speed?: number;
    resolution?: number;
    interactive?: boolean;
    cursorStrength?: number;
    cursorRadius?: number;
    seed?: number;
    paused?: boolean;
}
/** Interactive, shaded procedural cloud bank. Keeps CloudField's original public name. */
export declare function CloudField({ color, colors, backgroundColor, anchor, height, coverage, density, scale, towers, opacity, wind, billow, speed, resolution, interactive, cursorStrength, cursorRadius, seed, paused, className, style, children, onPointerMove, onPointerLeave, ...rest }: CloudFieldProps): React.JSX.Element;
