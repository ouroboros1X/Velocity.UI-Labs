import * as React from 'react';
export interface TreeNavItem {
    label: string;
    href: string;
    /** Small pill after the label, e.g. "New". */
    badge?: string;
    /** Opens in a new tab. */
    external?: boolean;
}
type LinkComponent = 'a' | React.ComponentType<React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
}>;
export interface TreeNavProps {
    items: TreeNavItem[];
    /** href of the current page; the marker and background rest on this row. */
    activeHref?: string;
    /** Slide the marker and background to the hovered row and spring back on leave. */
    followHover?: boolean;
    /** Element used for links, e.g. Next's Link. Defaults to a plain anchor. */
    linkComponent?: LinkComponent;
    onSelect?: (item: TreeNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
    className?: string;
}
export declare function TreeNav({ items, activeHref, followHover, linkComponent: Link, onSelect, className, }: TreeNavProps): React.JSX.Element;
export {};
