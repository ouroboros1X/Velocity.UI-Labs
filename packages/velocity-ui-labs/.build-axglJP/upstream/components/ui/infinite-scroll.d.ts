import * as React from "react";
interface InfiniteScrollProps {
    isLoading: boolean;
    hasMore: boolean;
    next: () => unknown;
    threshold?: number;
    root?: Element | Document | null;
    rootMargin?: string;
    reverse?: boolean;
    children?: React.ReactNode;
}
export default function InfiniteScroll({ isLoading, hasMore, next, threshold, root, rootMargin, reverse, children, }: InfiniteScrollProps): React.JSX.Element;
export {};
