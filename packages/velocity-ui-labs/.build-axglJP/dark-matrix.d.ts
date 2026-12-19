import * as React from 'react';
import type { FeatureGroup, Plan } from "./pricing-types.js";
export type DarkMatrixVariant = 'Sections' | 'Flat';
export interface DarkMatrixProps {
    plans: Plan[];
    eyebrow?: string;
    heading?: string;
    subheading?: string;
    groups: FeatureGroup[];
    hints?: Record<string, string>;
    variant?: DarkMatrixVariant;
    className?: string;
}
export declare function DarkMatrix({ plans, groups, eyebrow, heading, subheading, hints, variant, className, }: DarkMatrixProps): React.JSX.Element;
export default DarkMatrix;
