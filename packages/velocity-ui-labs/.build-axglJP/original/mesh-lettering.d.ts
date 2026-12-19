import * as React from "react";
export interface MeshLetteringProps extends React.HTMLAttributes<HTMLSpanElement> {
    text: string;
    colors?: [string, string];
    sheen?: number;
    gloss?: number;
    iridescence?: number;
    depth?: number;
    weave?: number;
    weaveSize?: number;
    wind?: number;
    windAngle?: number;
    flow?: number;
    paused?: boolean;
    interactive?: boolean;
}
/** A lightweight satin-and-sheen text treatment built with CSS layers. */
export declare function MeshLettering({ text, colors, sheen, gloss, iridescence, depth, weave, weaveSize, wind, windAngle, flow, paused, interactive, onPointerMove, onPointerLeave, className, style, ...props }: MeshLetteringProps): React.JSX.Element;
