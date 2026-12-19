/**
 * Everything the footer blocks share: the icon set, the brand lockup, the
 * social row and the bottom bar.
 *
 * The earlier blocks inlined their own glyphs so each file copied out whole.
 * That stopped scaling once every footer needed the same wordmark, the same
 * three social marks and the same bottom bar — eighteen copies of the same
 * markup drift within a week. This ships alongside each block instead: the
 * registry item for `x-footer` lists this file too, so `npx shadcn add` writes
 * both and the block still installs in one command.
 *
 * Two icon styles live here on purpose:
 *
 *   - Utility icons — arrows, search, check, the rest — are **outline**. A
 *     filled arrow beside 13px text reads as a blob, and a filled chevron in a
 *     select looks like a warning triangle.
 *   - Social and brand marks are **solid**, because a logo drawn in outline is
 *     not that logo. These are the same paths the live site uses.
 */
type IconProps = React.SVGProps<SVGSVGElement>;
export declare function IconArrowRight(props: IconProps): import("react").JSX.Element;
export declare function IconArrowUpRight(props: IconProps): import("react").JSX.Element;
export declare function IconArrowUp(props: IconProps): import("react").JSX.Element;
export declare function IconChevronDown(props: IconProps): import("react").JSX.Element;
export declare function IconChevronRight(props: IconProps): import("react").JSX.Element;
export declare function IconSearch(props: IconProps): import("react").JSX.Element;
export declare function IconCheck(props: IconProps): import("react").JSX.Element;
export declare function IconCopy(props: IconProps): import("react").JSX.Element;
export declare function IconLocation(props: IconProps): import("react").JSX.Element;
export declare function IconMail(props: IconProps): import("react").JSX.Element;
export declare function IconPhone(props: IconProps): import("react").JSX.Element;
export declare function IconClock(props: IconProps): import("react").JSX.Element;
export declare function IconShield(props: IconProps): import("react").JSX.Element;
export declare function IconStar(props: IconProps): import("react").JSX.Element;
export declare function IconSparkle(props: IconProps): import("react").JSX.Element;
export declare function IconEnter(props: IconProps): import("react").JSX.Element;
/** Compatibility name for the Velocity UI brand mark. */
export declare function SpectrumLogo(props: IconProps): null;
export declare function IconGitHub(props: IconProps): import("react").JSX.Element;
export declare function IconX(props: IconProps): import("react").JSX.Element;
export declare function IconLinkedIn(props: IconProps): import("react").JSX.Element;
export declare const SPECTRUM: {
    name: string;
    tagline: string;
    url: string;
    copyright: string;
};
export interface FooterSocial {
    label: string;
    href: string;
    icon: React.ComponentType<IconProps>;
}
export declare const SPECTRUM_SOCIALS: FooterSocial[];
export interface FooterLinkGroup {
    title: string;
    links: {
        label: string;
        href: string;
        badge?: string;
    }[];
}
export declare const SPECTRUM_GROUPS: FooterLinkGroup[];
export declare const SPECTRUM_LEGAL: never[];
export type FooterTone = 'auto' | 'dark';
/** The mark and the wordmark, locked up. */
export declare function BrandLockup({ brand, href, tone, className, }: {
    brand?: string;
    href?: string;
    tone?: FooterTone;
    className?: string;
}): import("react").JSX.Element;
/** The social row. Solid marks, 32px hit area, one hover transition. */
export declare function FooterSocials({ socials, tone, className, }: {
    socials?: FooterSocial[];
    tone?: FooterTone;
    className?: string;
}): import("react").JSX.Element | null;
/**
 * The bottom bar every footer ends on: lockup and copyright left, utility links
 * and social marks right. One component rather than eighteen hand-rolled
 * copies, which is the only way they stay identical.
 */
export declare function FooterBar({ brand, copyright, links, socials, tone, showLockup, className, }: {
    brand?: string;
    copyright?: string;
    links?: {
        label: string;
        href: string;
    }[];
    socials?: FooterSocial[];
    tone?: FooterTone;
    showLockup?: boolean;
    className?: string;
}): import("react").JSX.Element;
export {};
