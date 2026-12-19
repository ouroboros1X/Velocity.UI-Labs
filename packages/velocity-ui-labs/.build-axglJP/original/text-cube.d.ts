import * as React from "react";
export interface TextCubeProps extends React.HTMLAttributes<HTMLDivElement> {
    word?: string;
    fill?: "word" | "letters" | "random";
    charset?: string;
    density?: number;
    cubeSize?: number;
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    accentColor?: string;
    perspective?: number;
    interactive?: boolean;
    paused?: boolean;
    rotationSpeed?: number;
}
/** A rotating CSS cube whose six faces are tiled with readable or scrambled text. */
export declare function TextCube({ word, fill, charset, density, cubeSize, fontSize, fontWeight, color, accentColor, perspective, interactive, paused, rotationSpeed, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerLeave, ...props }: TextCubeProps): React.JSX.Element;
