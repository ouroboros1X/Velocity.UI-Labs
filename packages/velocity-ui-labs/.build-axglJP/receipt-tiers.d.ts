import type { Plan } from "./pricing-types.js";
export type ReceiptTiersVariant = 'Tilted' | 'Straight';
export interface ReceiptTiersProps {
    plans: Plan[];
    eyebrow?: string;
    heading?: string;
    subheading?: string;
    merchant?: string;
    merchantLine?: string;
    variant?: ReceiptTiersVariant;
    className?: string;
}
export declare function ReceiptTiers({ plans, eyebrow, heading, subheading, merchant, merchantLine, variant, className, }: ReceiptTiersProps): import("react").JSX.Element;
export default ReceiptTiers;
