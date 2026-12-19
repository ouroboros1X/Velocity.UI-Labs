import { type FooterSocial } from "./footer-kit.js";
type IconProps = React.SVGProps<SVGSVGElement>;
export type TrustCenterFooterVariant = 'Badges' | 'Detailed';
export interface TrustBadge {
    id: string;
    label: string;
    scope: string;
    issued: string;
    href: string;
}
export interface CustomerMark {
    name: string;
    mark: React.ComponentType<IconProps>;
}
export interface TrustCenterFooterProps {
    socials?: FooterSocial[];
    brand: string;
    headline?: string;
    badges: TrustBadge[];
    /** Logos for the "deployed inside" row. Defaults to the bundled set. */
    customers?: CustomerMark[];
    customersLabel?: string;
    /** Link columns. A trust page is still a footer; without them it reads as a banner. */
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    requestLabel?: string;
    onRequestReport?: () => void;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    variant?: TrustCenterFooterVariant;
    className?: string;
}
export declare function TrustCenterFooter({ socials, brand, headline, badges, customers, customersLabel, groups, requestLabel, onRequestReport, links, copyright, variant, className, }: TrustCenterFooterProps): import("react").JSX.Element;
export default TrustCenterFooter;
