import * as React from "react";
export interface NavListItem {
    icon?: React.ReactNode;
    label: string;
    href?: string;
}
export interface NavListCardProps {
    title?: string;
    items?: NavListItem[];
    className?: string;
}
export declare const PLANNING_NAV_ITEMS: NavListItem[];
export declare const SUPPORT_NAV_ITEMS: NavListItem[];
export declare function NavListCard({ title, items, className, }: NavListCardProps): React.JSX.Element;
