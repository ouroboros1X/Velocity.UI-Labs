import * as React from "react";
export interface RibbonTypeProps extends React.SVGProps<SVGSVGElement> {
    text?: string;
    separator?: string;
    colors?: [string, string];
    band?: boolean;
    path?: "wave" | "loop" | "helix";
    pathData?: string;
    viewBox?: string;
    pathScale?: number;
    ribbons?: number;
    gap?: number;
    ribbonWidth?: number;
    speed?: number;
    direction?: "left" | "right";
    paused?: boolean;
}
/** Text riding on softly twisted, animated SVG ribbon paths. */
export declare function RibbonType({ text, separator, colors, band, path, pathData, viewBox, pathScale, ribbons, gap, ribbonWidth, speed, direction, paused, className, style, ...props }: RibbonTypeProps): React.JSX.Element;
