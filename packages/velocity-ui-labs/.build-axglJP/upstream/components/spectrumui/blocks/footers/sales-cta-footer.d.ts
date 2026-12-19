import { type FooterSocial } from "./footer-kit.js";
export type SalesCtaFooterVariant = 'Split' | 'Stacked';
export interface SalesCtaFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    blurb?: string;
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    minSeats?: number;
    maxSeats?: number;
    defaultSeats?: number;
    pricePerSeat?: number;
    currency?: string;
    ctaLabel?: string;
    onContact?: (seats: number) => void;
    copyright?: string;
    variant?: SalesCtaFooterVariant;
    className?: string;
}
export declare function SalesCtaFooter({ links, socials, brand, headline, blurb, groups, minSeats, maxSeats, defaultSeats, pricePerSeat, currency, ctaLabel, onContact, copyright, variant, className, }: SalesCtaFooterProps): import("react").JSX.Element;
export default SalesCtaFooter;
