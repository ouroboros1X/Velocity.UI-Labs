import { type FooterSocial } from "./footer-kit.js";
export type RegionPickerFooterVariant = 'Popover' | 'Inline';
export interface FooterRegionOption {
    id: string;
    name: string;
    flag: string;
    locale: string;
    currency: string;
    residency: string;
    utcOffset: number;
}
export interface RegionPickerFooterProps {
    socials?: FooterSocial[];
    brand: string;
    regions: FooterRegionOption[];
    value?: string;
    onChange?: (id: string) => void;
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
    note?: string;
    copyright?: string;
    variant?: RegionPickerFooterVariant;
    className?: string;
}
export declare function RegionPickerFooter({ socials, brand, regions, value, onChange, groups, links, note, copyright, variant, className, }: RegionPickerFooterProps): import("react").JSX.Element;
export default RegionPickerFooter;
