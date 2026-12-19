import type { Plan } from "./pricing-types.js";
export type SerifTiersVariant = 'Ember' | 'Ink';
export interface SerifTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading: string;
    subheading?: string;
    variant?: SerifTiersVariant;
    className?: string;
}
export declare function SerifTiers({ plans, eyebrow, heading, subheading, variant, className, }: SerifTiersProps): import("react").JSX.Element;
export default SerifTiers;
