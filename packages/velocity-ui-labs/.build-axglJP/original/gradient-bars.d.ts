import * as React from "react";
export interface GradientBarsProps extends React.HTMLAttributes<HTMLDivElement> {
    barCount?: number;
    gradientPower?: number;
    balance?: number;
    speed?: number;
    phaseSpread?: number;
    mirrorRepeat?: number;
    alternateDirection?: number;
    invertSpeed?: number;
    phaseRange?: number;
    curvePower?: number;
    easingMode?: 0 | 1 | 2;
    vertical?: boolean;
    color?: string;
    backgroundColor?: string;
    opacity?: number;
    cursorInteraction?: boolean;
    paused?: boolean;
    dpr?: number;
    width?: number | string;
    height?: number | string;
    children?: React.ReactNode;
}
export declare function GradientBars({ barCount, gradientPower, balance, speed, phaseSpread, mirrorRepeat, alternateDirection, invertSpeed, phaseRange, curvePower, easingMode, vertical, color, backgroundColor, opacity, cursorInteraction, paused, dpr, width, height, className, style, children, ...props }: GradientBarsProps): React.JSX.Element;
