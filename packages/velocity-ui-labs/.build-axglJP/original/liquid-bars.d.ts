import * as React from "react";
export interface LiquidBarsProps extends React.HTMLAttributes<HTMLDivElement> {
    color?: string;
    barCount?: number;
    speed?: number;
    scale?: number;
    waveComplexity?: number;
    waveAmplitude?: number;
    reflectionFrequency?: number;
    streakIntensity?: number;
    metallicContrast?: number;
    highlightWarmth?: number;
    refractionStrength?: number;
    edgeWidth?: number;
    edgeSoftness?: number;
    fresnelIntensity?: number;
    edgeHighlight?: number;
    gapDarkness?: number;
    refractionWaveSpeed?: number;
    refractionWaveFrequency?: number;
    opacity?: number;
    paused?: boolean;
    width?: number | string;
    height?: number | string;
    children?: React.ReactNode;
}
/** Glossy liquid-metal columns with flowing refraction and reflected light. */
export declare function LiquidBars({ color, barCount, speed, scale, waveComplexity, waveAmplitude, reflectionFrequency, streakIntensity, metallicContrast, highlightWarmth, refractionStrength, edgeWidth, edgeSoftness, fresnelIntensity, edgeHighlight, gapDarkness, refractionWaveSpeed, refractionWaveFrequency, opacity, paused, width, height, className, style, children, ...props }: LiquidBarsProps): React.JSX.Element;
