import { type FooterSocial } from "./footer-kit.js";
export type MegaSitemapFooterVariant = 'Expanded' | 'Compact';
export interface MegaSitemapLink {
    label: string;
    href: string;
    badge?: string;
}
export interface MegaSitemapGroup {
    title: string;
    links: MegaSitemapLink[];
    seeAll?: {
        label: string;
        href: string;
    };
}
export interface MegaSitemapColumn {
    groups: MegaSitemapGroup[];
}
export interface MegaSitemapFooterProps {
    brand: string;
    tagline?: string;
    columns: MegaSitemapColumn[];
    legal?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    regions?: string[];
    languages?: string[];
    newsletter?: {
        eyebrow: string;
        blurb: string;
        cta: string;
    };
    onSubscribe?: () => void;
    copyright?: string;
    variant?: MegaSitemapFooterVariant;
    className?: string;
}
export declare function MegaSitemapFooter({ brand, tagline, columns, legal, socials, regions, languages, newsletter, onSubscribe, copyright, variant, className, }: MegaSitemapFooterProps): import("react").JSX.Element;
export default MegaSitemapFooter;
