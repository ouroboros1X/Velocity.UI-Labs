import * as React from "react";
export interface RisingInkProps extends React.HTMLAttributes<HTMLSpanElement> {
    text: string;
    colors?: [string, string];
    lift?: number;
    radius?: number;
    plates?: number;
    interactive?: boolean;
    paused?: boolean;
}
/** Lift individual letterforms into CSS 3D extrusion near the pointer. */
export declare function RisingInk({ text, colors, lift, radius, plates, interactive, paused, className, style, onPointerMove, onPointerLeave, ...props }: RisingInkProps): React.JSX.Element;
