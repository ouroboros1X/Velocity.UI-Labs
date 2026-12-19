import { type FooterSocial } from "./footer-kit.js";
export type LinkSearchFooterVariant = 'Search' | 'Browse';
export interface LinkSearchGroup {
    title: string;
    links: {
        label: string;
        href: string;
    }[];
}
export interface LinkSearchFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    brand: string;
    groups: LinkSearchGroup[];
    placeholder?: string;
    emptyLabel?: string;
    copyright?: string;
    variant?: LinkSearchFooterVariant;
    className?: string;
}
export declare function LinkSearchFooter({ links, socials, brand, groups, placeholder, emptyLabel, copyright, variant, className, }: LinkSearchFooterProps): import("react").JSX.Element;
export default LinkSearchFooter;
