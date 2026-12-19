import * as React from "react";
export interface VaporTypeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    words?: string[];
    color?: string;
    vaporColor?: string;
    density?: number;
    particleSize?: number;
    spread?: number;
    rise?: number;
    turbulence?: number;
    diffusion?: number;
    grain?: number;
    sweep?: "left" | "right" | "center" | "top" | "scatter";
    stagger?: number;
    condense?: number;
    hold?: number;
    dissolve?: number;
    loop?: boolean;
    startOnView?: boolean;
    interactive?: boolean;
    breath?: number;
    breathRadius?: number;
    recovery?: number;
    clickAdvance?: boolean;
    pauseOnHover?: boolean;
    paused?: boolean;
    vaporRef?: React.Ref<{
        next: () => void;
        replay: () => void;
    }>;
    onWordChange?: (index: number) => void;
}
/** Cycle headlines that condense from, and dissolve into, a lightweight particle field. */
export declare function VaporType({ words, color, vaporColor, density, particleSize, spread, rise, turbulence, diffusion, grain, sweep, stagger, condense, hold, dissolve, loop, startOnView, interactive, breath, breathRadius, recovery, clickAdvance, pauseOnHover, paused, vaporRef, onWordChange, className, style, ...props }: VaporTypeProps): React.JSX.Element;
