import * as React from "react";
export interface ClickSparkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    sparkCount?: number;
    sparkColor?: string;
}
/** A button that emits a brief radial spark burst on activation. */
export declare function ClickSpark({ children, sparkCount, sparkColor, className, onClick, ...props }: ClickSparkProps): React.JSX.Element;
