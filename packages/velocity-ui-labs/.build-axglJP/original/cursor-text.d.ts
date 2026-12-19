import * as React from "react";
export interface CursorTextPerson {
    name: string;
    color: string;
    ink?: string;
    anchor?: [number, number];
    from?: number;
}
export interface CursorTextProps extends React.HTMLAttributes<HTMLDivElement> {
    text?: string;
    people?: readonly CursorTextPerson[];
    messages?: readonly string[];
    cursorScale?: number;
    stagger?: number;
    drift?: number;
    follow?: number;
    showNames?: boolean;
    alwaysVisible?: boolean;
    commentDuration?: number;
    grabAfter?: number;
    frameDuration?: number;
    frameColor?: string;
    as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    fontSize?: number | string;
    fontWeight?: number | string;
    letterSpacing?: string;
    lineHeight?: number | string;
    color?: string;
}
/** Show named collaborator pointers, comments, and a brief selection frame around text. */
export declare function CollaboratorCursorText({ text, people, messages, cursorScale, stagger, drift, follow, showNames, alwaysVisible, commentDuration, grabAfter, frameDuration, frameColor, as, fontSize, fontWeight, letterSpacing, lineHeight, color, className, style, onClick, onKeyDown, onPointerEnter, onPointerLeave, onPointerMove, ...props }: CursorTextProps): React.JSX.Element;
