import type { Plan } from "./pricing-types.js";
export type BlueprintTiersVariant = 'Marks' | 'Clean';
export interface BlueprintTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading: string;
    subheading?: string;
    freeNote?: string;
    yearlyNote?: string;
    variant?: BlueprintTiersVariant;
    className?: string;
}
export declare function BlueprintTiers({ plans, eyebrow, heading, subheading, freeNote, yearlyNote, variant, className, }: BlueprintTiersProps): import("react").JSX.Element;
export default BlueprintTiers;
