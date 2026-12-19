import { type FooterSocial } from "./footer-kit.js";
export type NewsletterFooterVariant = 'Panel' | 'Inline';
export interface NewsletterFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    brand: string;
    headline?: string;
    blurb?: string;
    cadence?: string;
    /** Three lines of "what actually lands in your inbox". Carries the panel. */
    perks?: string[];
    /** Reader avatars beside the count. Photos, not initials. */
    readers?: {
        src: string;
        initials: string;
    }[];
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    socials?: FooterSocial[];
    onSubscribe?: (email: string) => void;
    copyright?: string;
    variant?: NewsletterFooterVariant;
    className?: string;
}
export declare function NewsletterFooter({ links, brand, headline, blurb, cadence, perks, readers, groups, socials, onSubscribe, copyright, variant, className, }: NewsletterFooterProps): import("react").JSX.Element;
export default NewsletterFooter;
