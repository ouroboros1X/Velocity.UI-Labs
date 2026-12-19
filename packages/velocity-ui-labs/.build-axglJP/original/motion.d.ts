import * as React from "react";
export interface NumberTickerProps {
    value: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    locale?: string;
    className?: string;
}
/** Rolls each changed digit independently. Durations are in milliseconds. */
export declare function NumberTicker({ value, duration, prefix, suffix, locale, className }: NumberTickerProps): React.JSX.Element;
export interface ActionBarItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    disabled?: boolean;
    onClick?: () => void;
}
export interface ExpandableActionBarProps {
    items: ActionBarItem[];
    label?: string;
    onAction?: (item: ActionBarItem) => void;
    className?: string;
}
/** A keyboard-accessible toolbar whose labels expand on hover or focus. */
export declare function ExpandableActionBar({ items, label, onAction, className }: ExpandableActionBarProps): React.JSX.Element;
