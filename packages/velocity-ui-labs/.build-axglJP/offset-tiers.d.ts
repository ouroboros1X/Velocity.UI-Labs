import type { Plan } from "./pricing-types.js";
export type OffsetTiersVariant = 'Staggered' | 'Level';
export interface OffsetTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading?: string;
    subheading?: string;
    currency?: string;
    variant?: OffsetTiersVariant;
    className?: string;
}
export declare function OffsetTiers({ plans, eyebrow, heading, subheading, currency, variant, className, }: OffsetTiersProps): import("react").JSX.Element;
export default OffsetTiers;
