import * as React from "react";
export interface CipherRevealProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    trigger?: "view" | "mount" | "manual";
    order?: "left" | "right" | "center" | "random";
    from?: "blank" | "scrambled";
    charset?: string;
    duration?: number;
    scramble?: number;
    rate?: number;
    hover?: "trail" | "replay" | "none";
    trailDuration?: number;
    loop?: boolean;
    interval?: number;
    color?: string;
    scrambleColor?: string;
    fontSize?: number | string;
    fontWeight?: number | string;
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    replayRef?: React.Ref<{
        replay: () => void;
    }>;
    onComplete?: () => void;
}
/** Decode a headline from randomized glyphs, with optional pointer and loop replay. */
export declare function CipherReveal({ text, trigger, order, from, charset, duration, scramble, rate, hover, trailDuration, loop, interval, color, scrambleColor, fontSize, fontWeight, as, className, style, replayRef, onComplete, ...props }: CipherRevealProps): React.JSX.Element;
