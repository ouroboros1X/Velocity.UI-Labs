import * as React from "react";
export interface ThreeDTextRevealProps extends React.HTMLAttributes<HTMLElement> {
    items?: string[];
    textClassName?: string;
    scrollDistance?: string;
    perspective?: number;
    radiusOffset?: number;
    startRotation?: number;
    endRotation?: number;
    fontSize?: string;
    fontWeight?: number | string;
}
/** Scroll through a responsive text cylinder with low-cost CSS 3D transforms. */
export declare function ThreeDTextReveal({ items, textClassName, scrollDistance, perspective, radiusOffset, startRotation, endRotation, fontSize, fontWeight, className, style, ...props }: ThreeDTextRevealProps): React.JSX.Element;
