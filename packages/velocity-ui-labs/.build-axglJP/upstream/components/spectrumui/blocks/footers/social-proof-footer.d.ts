import { type SVGProps } from 'react';
import { type FooterSocial } from "./footer-kit.js";
/**
 * Twelve customer marks, invented and drawn here rather than imported.
 *
 * A logo wall that ships with real companies in it looks convincing on this
 * page and is wrong in every install — whoever copies the block inherits
 * somebody else's trademarks and has to strip them before shipping. These are
 * drawn to the same register instead: one colour, `currentColor`, geometry
 * built from straight lines, rectangles and circles on a 24px grid so the set
 * stays optically consistent and crisp at 20px. Pass your own `customers` and
 * nothing else about the block changes.
 */
type MarkProps = SVGProps<SVGSVGElement>;
export declare function MarkRidgeline(props: MarkProps): import("react").JSX.Element;
export declare function MarkPostmark(props: MarkProps): import("react").JSX.Element;
export declare function MarkCalla(props: MarkProps): import("react").JSX.Element;
export declare function MarkHollowCreek(props: MarkProps): import("react").JSX.Element;
export declare function MarkTessellate(props: MarkProps): import("react").JSX.Element;
export declare function MarkBrightHarbour(props: MarkProps): import("react").JSX.Element;
export declare function MarkNineYards(props: MarkProps): import("react").JSX.Element;
export declare function MarkStudioMono(props: MarkProps): import("react").JSX.Element;
export declare function MarkNorthwind(props: MarkProps): import("react").JSX.Element;
export declare function MarkCobalt(props: MarkProps): import("react").JSX.Element;
export declare function MarkLinework(props: MarkProps): import("react").JSX.Element;
export declare function MarkMeridian(props: MarkProps): import("react").JSX.Element;
export declare const DEFAULT_CUSTOMERS: CustomerLogo[];
export type SocialProofFooterVariant = 'Marquee' | 'Grid';
export interface CustomerLogo {
    name: string;
    mark: React.ComponentType<SVGProps<SVGSVGElement>>;
}
export interface ProofStat {
    label: string;
    value: number;
    suffix?: string;
}
export interface SocialProofFooterProps {
    socials?: FooterSocial[];
    brand: string;
    customers?: CustomerLogo[];
    stats: ProofStat[];
    /** Link columns. A logo wall with no navigation under it is a banner. */
    groups?: {
        title: string;
        links: {
            label: string;
            href: string;
        }[];
    }[];
    eyebrow?: string;
    rating?: number;
    ratingSource?: string;
    links?: {
        label: string;
        href: string;
    }[];
    copyright?: string;
    /** Seconds for one full pass of the marquee. Longer is calmer. */
    speed?: number;
    variant?: SocialProofFooterVariant;
    className?: string;
}
export declare function SocialProofFooter({ socials, brand, customers, stats, groups, eyebrow, rating, ratingSource, links, copyright, speed, variant, className, }: SocialProofFooterProps): import("react").JSX.Element;
export default SocialProofFooter;
