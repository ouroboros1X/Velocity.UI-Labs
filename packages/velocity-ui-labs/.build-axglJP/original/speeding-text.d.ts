import * as React from "react";
export interface SpeedingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    value?: number;
    from?: number;
    words?: string[];
    duration?: number;
    interval?: number;
    prefix?: string;
    suffix?: string;
    locale?: string;
    decimals?: number;
    loop?: boolean;
    blurStrength?: number;
    maxBlur?: number;
    startOnView?: boolean;
    paused?: boolean;
    replayOnClick?: boolean;
}
/** Count to a formatted value or race through a word list with a blur trail. */
export declare function SpeedingText({ value, from, words, duration, interval, prefix, suffix, locale, decimals, loop, blurStrength, maxBlur, startOnView, paused, replayOnClick, onClick, onKeyDown, className, style, ...props }: SpeedingTextProps): React.JSX.Element;
