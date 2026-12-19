import * as React from "react";
export interface SignalTypeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
    text?: string;
    trigger?: "view" | "mount" | "hover" | "manual";
    order?: "random" | "start" | "center" | "end";
    unlit?: "outline" | "dim" | "none";
    color?: string;
    glowColor?: string;
    glow?: number;
    flickers?: number;
    speed?: number;
    stagger?: number;
    delay?: number;
    interference?: number;
    interferenceRadius?: number;
    instability?: number;
    loop?: boolean;
    loopDelay?: number;
    seed?: number;
    paused?: boolean;
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    signalRef?: React.Ref<{
        ignite: () => void;
        cycle: () => void;
        powerDown: () => void;
    }>;
    onComplete?: () => void;
}
/** A neon-like headline that flickers through a staggered power-on sequence. */
export declare function SignalType({ text, trigger, order, unlit, color, glowColor, glow, flickers, speed, stagger, delay, interference, interferenceRadius, instability, loop, loopDelay, seed, paused, as, signalRef, onComplete, className, style, ...props }: SignalTypeProps): React.JSX.Element;
