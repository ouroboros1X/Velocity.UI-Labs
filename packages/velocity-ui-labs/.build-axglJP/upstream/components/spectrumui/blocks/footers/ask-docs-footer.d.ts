import { type FooterSocial } from "./footer-kit.js";
export type AskDocsFooterVariant = 'Inline' | 'Expanded';
export interface AskCitation {
    index: number;
    title: string;
    href: string;
}
export interface AskDocsFooterProps {
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    placeholder?: string;
    suggestions?: string[];
    /** Link columns under the ask surface. Without them this is a search box. */
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    answer: string;
    citations?: AskCitation[];
    chunk?: number;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    variant?: AskDocsFooterVariant;
    className?: string;
}
export declare function AskDocsFooter({ socials, brand, headline, placeholder, suggestions, groups, answer, citations, chunk, links, copyright, variant, className, }: AskDocsFooterProps): import("react").JSX.Element;
export default AskDocsFooter;
