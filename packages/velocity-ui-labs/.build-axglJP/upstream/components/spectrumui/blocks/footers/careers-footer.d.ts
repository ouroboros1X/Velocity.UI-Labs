import { type FooterSocial } from "./footer-kit.js";
export type CareersFooterVariant = 'Ticker' | 'List';
export interface CareersRole {
    title: string;
    department: string;
    location: string;
    type: string;
}
export interface CareersFooterProps {
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    roles: CareersRole[];
    allRolesHref?: string;
    /** Link columns. Without them a careers footer is a banner, not a footer. */
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    interval?: number;
    variant?: CareersFooterVariant;
    className?: string;
}
export declare function CareersFooter({ socials, brand, headline, roles, allRolesHref, groups, links, copyright, interval, variant, className, }: CareersFooterProps): import("react").JSX.Element;
export default CareersFooter;
