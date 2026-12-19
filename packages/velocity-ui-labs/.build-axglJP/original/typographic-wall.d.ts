import * as React from "react";
export type TypographicWallWord = string | {
    label: string;
    href?: string;
};
export interface TypographicWallProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    words?: TypographicWallWord[] | string;
    colors?: [string, string];
    charset?: "letters" | "upper" | "lower" | "digits" | "binary" | "hex" | "symbols" | string;
    layout?: "scatter" | "diagonal" | "list" | "center";
    direction?: "down" | "up" | "right" | "left" | "diagonal";
    fontSize?: number;
    fontWeight?: number;
    lineHeight?: number;
    letterSpacing?: number;
    density?: number;
    wallOpacity?: number;
    shimmer?: number;
    scrambleRate?: number;
    scanDuration?: number;
    holdDuration?: number;
    restDuration?: number;
    stagger?: number;
    bandWidth?: number;
    loop?: boolean;
    shuffle?: boolean;
    edgeFade?: number;
    interactive?: boolean;
    clickToShuffle?: boolean;
    paused?: boolean;
    wallRef?: React.Ref<{
        shuffle: () => void;
        replay: () => void;
        focus: (index: number | null) => void;
    }>;
    onWordClick?: (word: string, index: number) => void;
}
/** A responsive glyph field with a moving scan that reveals selectable words. */
export declare function TypographicWall({ words, colors, charset, layout, direction, fontSize, fontWeight, lineHeight, letterSpacing, density, wallOpacity, shimmer, scrambleRate, scanDuration, holdDuration, restDuration, stagger, bandWidth, loop, shuffle, edgeFade, interactive, clickToShuffle, paused, wallRef, onWordClick, className, style, ...props }: TypographicWallProps): React.JSX.Element;
