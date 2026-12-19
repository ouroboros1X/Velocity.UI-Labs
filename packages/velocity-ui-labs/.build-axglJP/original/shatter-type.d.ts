import * as React from "react";
export interface ShatterTypeHandle {
    shatter: (x?: number, y?: number) => void;
    assemble: () => void;
}
export interface ShatterTypeProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    colors?: readonly [string, string];
    accentColor?: string;
    fontSize?: number;
    fontWeight?: number;
    shardSize?: number;
    irregularity?: number;
    crack?: number;
    crackRadius?: number;
    heal?: number;
    shatter?: boolean;
    shatterRadius?: number;
    force?: number;
    spin?: number;
    gravity?: number;
    reassemble?: number;
    stiffness?: number;
    glint?: number;
    intro?: "assemble" | "drop" | "fade" | "none";
    introDuration?: number;
    autoplay?: boolean;
    autoplayInterval?: number;
    interactive?: boolean;
    paused?: boolean;
    quality?: number;
    shardRef?: React.Ref<ShatterTypeHandle>;
}
/** Build a glassy headline from small facets that crack, burst, and reassemble. */
export declare function ShatterType({ text, colors, accentColor, fontSize, fontWeight, shardSize, irregularity, crack, crackRadius, heal, shatter, shatterRadius, force, spin, gravity, reassemble, stiffness, glint, intro, introDuration, autoplay, autoplayInterval, interactive, paused, quality, shardRef, className, style, onPointerMove, onPointerLeave, onClick, onKeyDown, ...props }: ShatterTypeProps): React.JSX.Element;
