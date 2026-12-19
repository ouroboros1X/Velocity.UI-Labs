import * as React from "react";
export interface AuraBlobProps extends React.HTMLAttributes<HTMLDivElement> {
    colors?: readonly string[];
    layers?: number;
    radius?: number;
    speed?: number;
    stagger?: number;
    density?: number;
    hueDrift?: number;
    pulse?: number;
    grain?: number;
    interactive?: boolean;
    /** Enable stronger pointer-directed shape changes (Gradient Blob behavior). */
    enableCursorMorph?: boolean;
    morphIntensity?: number;
    size?: number;
    rotationSpeed?: number;
    autoRotate?: boolean;
    breathe?: boolean;
    breatheDuration?: number;
    breatheDelay?: number;
    metallic?: number;
    opacity?: number;
    parallax?: boolean;
    parallaxStrength?: number;
    touchEnabled?: boolean;
    maxFPS?: number;
    pauseWhenOffscreen?: boolean;
    paused?: boolean;
    quality?: number | "low" | "medium" | "high";
}
/** A soft, layered aura field with warped shells and subtle pointer tilt. */
export declare function AuraBlob({ colors, layers, radius, speed, stagger, density, hueDrift, pulse, grain, interactive, enableCursorMorph, morphIntensity, size, rotationSpeed, autoRotate, breathe, breatheDuration, breatheDelay, metallic, opacity, parallax, parallaxStrength, touchEnabled, maxFPS, pauseWhenOffscreen, paused, quality, className, style, onPointerMove, onPointerLeave, ...props }: AuraBlobProps): React.JSX.Element;
