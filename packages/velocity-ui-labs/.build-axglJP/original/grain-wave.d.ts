import * as React from "react";
export interface GrainWaveProps extends React.HTMLAttributes<HTMLDivElement> {
    waveCount?: number;
    waveAmplitude?: number;
    waveFrequency?: number;
    waveWidth?: number;
    lineThickness?: number;
    scale?: number;
    speed?: number;
    speedVariation?: number;
    brightness?: number;
    glow?: number;
    grainIntensity?: number;
    grainSize?: number;
    grainRate?: number;
    theme?: "auto" | "light" | "dark";
    startColor?: string;
    endColor?: string;
    lightBackground?: string;
    darkBackground?: string;
    opacity?: number;
    cursorInteraction?: boolean;
    cursorPull?: number;
    cursorRadius?: number;
    cursorLight?: number;
    paused?: boolean;
    dpr?: number;
    width?: number | string;
    height?: number | string;
    children?: React.ReactNode;
}
/** A fine-grained ribbon of animated color threads with pointer-bent folds. */
export declare function GrainWave({ waveCount, waveAmplitude, waveFrequency, waveWidth, lineThickness, scale, speed, speedVariation, brightness, glow, grainIntensity, grainSize, grainRate, theme, startColor, endColor, lightBackground, darkBackground, opacity, cursorInteraction, cursorPull, cursorRadius, cursorLight, paused, dpr, width, height, className, style, children, onPointerMove, onPointerLeave, ...props }: GrainWaveProps): React.JSX.Element;
