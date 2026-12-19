import { type FooterSocial } from "./footer-kit.js";
export type MinimalFooterVariant = 'Bar' | 'Centered';
export interface MinimalFooterCluster {
    title: string;
    links: {
        label: string;
        href: string;
    }[];
}
export interface MinimalFooterProps {
    brand: string;
    socials?: FooterSocial[];
    clusters: MinimalFooterCluster[];
    status?: string;
    copyright?: string;
    variant?: MinimalFooterVariant;
    className?: string;
}
export declare function MinimalFooter({ brand, socials, clusters, status, copyright, variant, className, }: MinimalFooterProps): import("react").JSX.Element;
export default MinimalFooter;
