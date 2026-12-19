import { type FooterSocial } from "./footer-kit.js";
export type TokenStreamFooterVariant = 'Stream' | 'Instant';
export interface TokenStreamFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    brand: string;
    manifesto: string;
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    meta?: {
        label: string;
        value: string;
    }[];
    copyright?: string;
    tokenDelay?: number;
    variant?: TokenStreamFooterVariant;
    className?: string;
}
export declare function TokenStreamFooter({ links, socials, brand, manifesto, groups, meta, copyright, tokenDelay, variant, className, }: TokenStreamFooterProps): import("react").JSX.Element;
export default TokenStreamFooter;
