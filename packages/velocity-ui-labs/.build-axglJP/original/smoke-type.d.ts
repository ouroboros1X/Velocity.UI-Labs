import * as React from "react";
export interface SmokeTypeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    smokeColor?: string;
    direction?: "left" | "right" | "center" | "edges" | "random";
    trigger?: "view" | "mount" | "manual";
    visible?: boolean;
    replayOnHover?: boolean;
    delay?: number;
    duration?: number;
    stagger?: number;
    rise?: number;
    turbulence?: number;
    softness?: number;
    density?: number;
    speed?: number;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: string;
    lineHeight?: number;
    align?: "left" | "center" | "right";
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    smokeRef?: React.Ref<{
        replay: () => void;
        condense: () => void;
        dissolve: () => void;
    }>;
    onComplete?: () => void;
}
/** Text condenses out of soft drifting smoke, letter by letter. */
export declare function SmokeType({ text, smokeColor, direction, trigger, visible, replayOnHover, delay, duration, stagger, rise, turbulence, softness, density, speed, fontSize, fontWeight, letterSpacing, lineHeight, align, as, smokeRef, onComplete, className, style, ...props }: SmokeTypeProps): React.JSX.Element;
