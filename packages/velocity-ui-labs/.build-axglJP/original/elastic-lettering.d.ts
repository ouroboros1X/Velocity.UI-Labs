import * as React from "react";
export interface ElasticLetteringProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    color?: string;
    tensionColor?: string;
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: string;
    tension?: number;
    stiffness?: number;
    damping?: number;
    bounce?: number;
    squash?: number;
    tilt?: number;
    reach?: number;
    lift?: number;
    pluckStrength?: number;
    echoes?: number;
    echoColors?: readonly [string, string];
    echoOpacity?: number;
    echoLag?: number;
    followStrength?: number;
    scatterOnHover?: boolean;
    scatterVelocity?: number;
    scatterRotation?: number;
    scatterScale?: number;
    scatterReturnAfter?: number;
    scatterDuration?: number;
    pluckOnClick?: boolean;
    throwable?: boolean;
    interactive?: boolean;
    align?: "left" | "center" | "right";
}
/** Let readers grab a phrase, pull its letters, and watch the spring settle. */
export declare function ElasticLettering({ text, color, tensionColor, fontSize, fontWeight, letterSpacing, tension, stiffness, damping, bounce, squash, tilt, reach, lift, pluckStrength, pluckOnClick, throwable, interactive, align, echoes, echoColors, echoOpacity, echoLag, followStrength, scatterOnHover, scatterVelocity, scatterRotation, scatterScale, scatterReturnAfter, scatterDuration, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onPointerEnter, onPointerLeave, onClick, onKeyDown, ...props }: ElasticLetteringProps): React.JSX.Element;
