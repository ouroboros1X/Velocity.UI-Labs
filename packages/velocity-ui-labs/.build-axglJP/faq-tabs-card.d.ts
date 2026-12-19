import * as React from "react";
export interface FaqItem {
    question: string;
    answer: string;
}
export interface FaqTab {
    label: string;
    faqs: FaqItem[];
}
export interface FAQTabsCardProps {
    tabs?: FaqTab[];
    /** Index of the tab selected initially. */
    defaultTab?: number;
    /** Index of the FAQ expanded initially (-1 for none). */
    defaultOpenIndex?: number;
    footerLabel?: string;
    onFooterClick?: () => void;
    className?: string;
}
export declare function FAQTabsCard({ tabs: tabsProp, defaultTab, defaultOpenIndex, footerLabel, onFooterClick, className, }: FAQTabsCardProps): React.JSX.Element;
