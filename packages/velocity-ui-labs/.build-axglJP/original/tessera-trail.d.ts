import * as React from "react";
export interface TesseraTrailProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: [string, string];
    textColor?: string;
    cellSize?: number;
    gap?: number;
    radius?: number;
    life?: number;
    maxTiles?: number;
    pop?: number;
    exitScale?: number;
    jitter?: number;
    gloss?: number;
    spread?: number;
    burst?: boolean;
    autoplay?: boolean;
    autoplaySpeed?: number;
    idleDelay?: number;
    interactive?: boolean;
    fontWeight?: number;
    fontFamily?: string;
    style?: React.CSSProperties;
    trailRef?: React.Ref<{
        burst: (x: number, y: number) => void;
        clear: () => void;
    }>;
}
/** Stamps animated letter tiles along a pointer trail. */
export declare function TesseraTrail({ text, colors, textColor, cellSize, gap, radius, life, maxTiles, pop, exitScale, jitter, gloss, spread, burst, autoplay, autoplaySpeed, idleDelay, interactive, fontWeight, fontFamily, className, style, children, trailRef, ...props }: TesseraTrailProps): React.JSX.Element;
