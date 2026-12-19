import { type FooterSocial } from "./footer-kit.js";
export type WaitlistFooterVariant = 'Waitlist' | 'Launched';
export interface WaitlistAvatar {
    /** Photo URL. Alt text stays empty — the count beside the stack says the thing. */
    src: string;
    /** Used as the React key and as the fallback monogram if the photo 404s. */
    initials: string;
}
export interface WaitlistFooterProps {
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    blurb?: string;
    avatars?: WaitlistAvatar[];
    count?: number;
    ctaLabel?: string;
    onJoin?: (email: string) => void;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    variant?: WaitlistFooterVariant;
    className?: string;
}
export declare function WaitlistFooter({ socials, brand, headline, blurb, avatars, count, ctaLabel, onJoin, links, copyright, variant, className, }: WaitlistFooterProps): import("react").JSX.Element;
export default WaitlistFooter;
