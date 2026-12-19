import * as React from "react";
export interface DominoLetteringProps extends React.HTMLAttributes<HTMLSpanElement> {
    text?: string;
    color?: string;
    direction?: "left" | "right";
    fall?: "side" | "back";
    delay?: number;
    stagger?: number;
    hold?: number;
    gravity?: number;
    loop?: boolean;
    loopDelay?: number;
    clickTopple?: boolean;
    intro?: boolean;
    paused?: boolean;
    fontSize?: number | string;
    fontWeight?: number | string;
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
}
/** Chain-tipple letters, then spring them upright in sequence. */
export declare function DominoLettering({ text, color, direction, fall, delay, stagger, hold, gravity, loop, loopDelay, clickTopple, intro, paused, fontSize, fontWeight, as, className, style, onClick, onKeyDown, ...props }: DominoLetteringProps): React.JSX.Element;
