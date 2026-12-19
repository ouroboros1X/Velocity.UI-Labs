import { type FooterSocial } from "./footer-kit.js";
export type WordmarkSpotlightFooterVariant = 'Spotlight' | 'Static';
export interface WordmarkSpotlightFooterProps {
    socials?: FooterSocial[];
    wordmark: string;
    tagline?: string;
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    legal?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    radius?: number;
    variant?: WordmarkSpotlightFooterVariant;
    className?: string;
}
export declare function WordmarkSpotlightFooter({ socials, wordmark, tagline, groups, legal, copyright, radius, variant, className, }: WordmarkSpotlightFooterProps): import("react").JSX.Element;
export default WordmarkSpotlightFooter;
