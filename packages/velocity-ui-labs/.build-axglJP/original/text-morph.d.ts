import * as React from "react";
export interface TextMorphProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children" | "onChange"> {
    words?: string[];
    morph?: "liquid" | "blur";
    morphColor?: string;
    tint?: number;
    align?: "left" | "center" | "right";
    interval?: number;
    duration?: number;
    stagger?: number;
    staggerFrom?: "start" | "end" | "center" | "edges" | "random";
    trigger?: "auto" | "hover" | "click";
    loop?: boolean;
    intro?: boolean;
    startOnView?: boolean;
    pauseOnHover?: boolean;
    paused?: boolean;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: number;
    textRef?: React.Ref<{
        next: () => void;
        goTo: (index: number) => void;
    }>;
    onChange?: (word: string, index: number) => void;
}
/** Morph between short phrases with a staggered, shared-space character transition. */
export declare function TextMorph({ words, morph, morphColor, tint, align, interval, duration, stagger, staggerFrom, trigger, loop, intro, startOnView, pauseOnHover, paused, fontSize, fontWeight, letterSpacing, textRef, onChange, className, style, ...props }: TextMorphProps): React.JSX.Element;
