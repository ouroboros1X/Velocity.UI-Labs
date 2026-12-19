import * as React from "react";
export interface GlyphLotteryProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    trigger?: "view" | "mount" | "manual";
    direction?: "left" | "right" | "center" | "edges" | "random";
    charset?: string;
    spinSpeed?: number;
    duration?: number;
    stagger?: number;
    loop?: boolean;
    interval?: number;
    spinOnHover?: boolean;
    clickToSpin?: boolean;
    flickable?: boolean;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: string;
    lineHeight?: number;
    align?: "left" | "center" | "right";
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    spinRef?: React.Ref<{
        spin: () => void;
    }>;
    onComplete?: () => void;
}
/** Independently animated character reels that spin and settle into a headline. */
export declare function GlyphLottery({ text, trigger, direction, charset, spinSpeed, duration, stagger, loop, interval, spinOnHover, clickToSpin, flickable, fontSize, fontWeight, letterSpacing, lineHeight, align, as, spinRef, onComplete, className, style, ...props }: GlyphLotteryProps): React.JSX.Element;
