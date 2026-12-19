import type { Plan } from "./pricing-types.js";
export type GradientTiersVariant = 'Tinted' | 'Plain';
export interface GradientTierNote {
    price?: string;
    priceNote?: string;
    footnote?: string;
}
export interface GradientTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading?: string;
    subheading?: string;
    notes?: GradientTierNote[];
    variant?: GradientTiersVariant;
    className?: string;
}
export declare function GradientTiers({ plans, eyebrow, heading, subheading, notes, variant, className, }: GradientTiersProps): import("react").JSX.Element;
export default GradientTiers;
