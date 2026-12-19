import { type FooterSocial } from "./footer-kit.js";
export type PolicyFooterVariant = 'Bar' | 'Panel';
export interface CookieCategory {
    id: string;
    label: string;
    description: string;
    locked?: boolean;
}
export interface PolicyFooterProps {
    socials?: FooterSocial[];
    brand: string;
    legalName?: string;
    categories: CookieCategory[];
    legal?: {
        label: string;
        href: string;
    }[];
    entities?: string[];
    onSave?: (enabled: string[]) => void;
    copyright?: string;
    variant?: PolicyFooterVariant;
    className?: string;
}
export declare function PolicyFooter({ socials, brand, legalName, categories, legal, entities, onSave, copyright, variant, className, }: PolicyFooterProps): import("react").JSX.Element;
export default PolicyFooter;
