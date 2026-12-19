import { type FooterSocial } from "./footer-kit.js";
export type ReleaseFeedFooterVariant = 'Feed' | 'Compact';
export type ReleaseKind = 'model' | 'api' | 'platform';
export interface FooterRelease {
    version: string;
    date: string;
    title: string;
    kind: ReleaseKind;
}
export interface ReleaseFeedFooterProps {
    links?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    brand: string;
    releases: FooterRelease[];
    changelogHref?: string;
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    copyright?: string;
    variant?: ReleaseFeedFooterVariant;
    className?: string;
}
export declare function ReleaseFeedFooter({ links, socials, brand, releases, changelogHref, groups, copyright, variant, className, }: ReleaseFeedFooterProps): import("react").JSX.Element;
export default ReleaseFeedFooter;
