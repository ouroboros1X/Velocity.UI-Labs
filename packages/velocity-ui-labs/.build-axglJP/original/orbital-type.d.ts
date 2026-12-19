import * as React from "react";
export interface OrbitalTypeProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    layout?: "bands" | "scatter";
    bands?: number;
    color?: string;
    accentColor?: string;
    backOpacity?: number;
    tilt?: number;
    interactive?: boolean;
    paused?: boolean;
}
/** Explore text arranged on lightweight CSS latitude bands or a glyph globe. */
export declare function OrbitalType({ text, layout, bands, color, accentColor, backOpacity, tilt, interactive, paused, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerLeave, ...props }: OrbitalTypeProps): React.JSX.Element;
