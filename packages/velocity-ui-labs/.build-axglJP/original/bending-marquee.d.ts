import * as React from "react";
export interface BendingMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
    items?: string[];
    separator?: string;
    duration?: number;
    direction?: "left" | "right";
    rows?: number;
    bend?: number;
    itemGap?: number;
    paused?: boolean;
    pauseOnHover?: boolean;
}
/** A looping typographic strip with subtly folded 3D phrase panels. */
export declare function BendingMarquee({ items, separator, duration, direction, rows, bend, itemGap, paused, pauseOnHover, className, style, ...props }: BendingMarqueeProps): React.JSX.Element;
