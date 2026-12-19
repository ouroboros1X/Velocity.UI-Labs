import * as React from 'react';
export interface ActivityItem {
    icon?: React.ReactNode;
    title: string;
    /** Small run-duration chip next to the title, e.g. "15s". */
    duration?: string;
    description: string;
    /** Right-aligned chip, e.g. "15H". Clipped on narrow cards, like the design. */
    timeAgo?: string;
}
export interface RecentActivityProps {
    title?: string;
    titleIcon?: React.ReactNode;
    items?: ActivityItem[];
    className?: string;
}
export declare function RecentActivity({ title, titleIcon, items, className, }: RecentActivityProps): React.JSX.Element;
