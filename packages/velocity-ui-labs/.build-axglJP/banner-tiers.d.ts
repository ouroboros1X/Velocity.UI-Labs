import type { Plan } from "./pricing-types.js";
export type BannerTiersVariant = 'Banner' | 'Badge';
export interface BannerTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading: string;
    variant?: BannerTiersVariant;
    className?: string;
}
export declare function BannerTiers({ plans, eyebrow, heading, variant, className, }: BannerTiersProps): import("react").JSX.Element;
export default BannerTiers;
