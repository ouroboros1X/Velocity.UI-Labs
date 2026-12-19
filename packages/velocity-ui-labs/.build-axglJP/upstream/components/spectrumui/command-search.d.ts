import * as React from "react";
export interface CommandSearchItem {
    label: string;
    icon?: React.ReactNode;
}
export interface CommandSearchGroup {
    label: string;
    items: CommandSearchItem[];
}
export interface CommandSearchProps {
    /** Static text for the search field (used when `autoType` is false). */
    query?: string;
    /** Queries the palette types out and live-filters by. */
    queries?: string[];
    /** Type the queries automatically and filter results as they type. */
    autoType?: boolean;
    placeholder?: string;
    /** Grouped results rendered below the search field. */
    groups?: CommandSearchGroup[];
    /** Called with the item when a row is clicked. */
    onSelect?: (item: CommandSearchItem) => void;
    /** Fixed height of the palette. Content overflows are clipped like a real palette. */
    height?: number;
    className?: string;
}
export declare function CommandSearch({ query, queries, autoType, placeholder, groups, onSelect, height, className, }: CommandSearchProps): React.JSX.Element;
