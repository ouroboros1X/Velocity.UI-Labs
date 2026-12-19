import * as React from "react";
export interface ChromaWavesProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Draw the classic prismatic wave field or the smooth concentric Color Loops variant. */
    mode?: "waves" | "loops";
    /** Paired colors cycled around the rings in loops mode. */
    loopColors?: readonly [string, string];
    /** Normalized center position for loops mode. */
    centerX?: number;
    centerY?: number;
    /** Number of loops visible between the center and farthest corner. */
    ringCount?: number;
    /** Ring body width relative to the gap between rings. */
    ringWidth?: number;
    /** Soft halo strength in loops mode. */
    glow?: number;
    /** Ring-edge breakup in loops mode. */
    interference?: number;
    /** Edge gathering and dimming in loops mode. */
    depth?: number;
    /** Brightness from zero to one in loops mode. */
    intensity?: number;
    /** Hover speed and brightness response in loops mode. */
    hoverStrength?: number;
    /** Click pulse strength in loops mode. */
    pulseStrength?: number;
    /** Rush outward on mount in loops mode. */
    intro?: boolean;
    color?: string;
    glowColor?: string;
    backgroundColor?: string;
    speed?: number;
    waveFrequency?: number;
    waveAmplitude?: number;
    distortion?: number;
    chromaShift?: number;
    noiseLevel?: number;
    flatness?: number;
    opacity?: number;
    theme?: "auto" | "light" | "dark";
    cursorInteraction?: boolean;
    cursorStrength?: number;
    cursorRadius?: number;
    paused?: boolean;
    quality?: "low" | "medium" | "high";
    adaptiveQuality?: boolean;
    dpr?: number;
    width?: number | string;
    height?: number | string;
    children?: React.ReactNode;
}
/** A radial wave field with prismatic fringes, procedural distortion and pointer lensing. */
export declare function ChromaWaves({ mode, loopColors, centerX, centerY, ringCount, ringWidth, glow: loopGlow, interference, depth, intensity, hoverStrength, pulseStrength, intro, color, glowColor, backgroundColor, speed, waveFrequency, waveAmplitude, distortion, chromaShift, noiseLevel, flatness, opacity, theme, cursorInteraction, cursorStrength, cursorRadius, paused, quality, adaptiveQuality, dpr, width, height, className, style, children, onPointerMove, onPointerLeave, onPointerDown, onPointerUp, ...props }: ChromaWavesProps): React.JSX.Element;
