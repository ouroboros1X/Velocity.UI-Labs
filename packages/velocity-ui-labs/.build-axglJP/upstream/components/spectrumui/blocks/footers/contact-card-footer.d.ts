import { type FooterSocial } from "./footer-kit.js";
export type ContactCardFooterVariant = 'Card' | 'Row';
export interface ContactCardFooterProps {
    socials?: FooterSocial[];
    brand: string;
    blurb?: string;
    email: string;
    phone?: string;
    address?: string;
    hours?: string;
    utcOffset?: number;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    variant?: ContactCardFooterVariant;
    className?: string;
}
export declare function ContactCardFooter({ socials, brand, blurb, email, phone, address, hours, utcOffset, links, copyright, variant, className, }: ContactCardFooterProps): import("react").JSX.Element;
export default ContactCardFooter;
