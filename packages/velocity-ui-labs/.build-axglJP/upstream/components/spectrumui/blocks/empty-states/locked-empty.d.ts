import * as React from 'react';
export type LockedEmptyVariant = 'Locked' | 'Trial';
export interface LockedEmptyProps {
    panelTitle?: string;
    planName?: string;
    title?: string;
    description?: string;
    /** What the plan actually buys. Three lines, no marketing. */
    includes?: string[];
    plansLabel?: string;
    trialLabel?: string;
    onUpgrade?: () => void;
    variant?: LockedEmptyVariant;
    className?: string;
}
export declare function LockedEmpty({ panelTitle, planName, title, description, includes, plansLabel, trialLabel, onUpgrade, variant, className, }: LockedEmptyProps): React.JSX.Element;
