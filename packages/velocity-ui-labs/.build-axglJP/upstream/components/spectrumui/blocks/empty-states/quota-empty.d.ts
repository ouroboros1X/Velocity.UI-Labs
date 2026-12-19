import * as React from 'react';
export type QuotaEmptyVariant = 'Reached' | 'Approaching';
export interface QuotaEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    used?: number;
    limit?: number;
    unit?: string;
    resetsIn?: string;
    /** Seven days of usage, 0 to 1, so the reader can see how they got here. */
    history?: number[];
    upgradeLabel?: string;
    onUpgrade?: () => void;
    variant?: QuotaEmptyVariant;
    className?: string;
}
export declare function QuotaEmpty({ panelTitle, title, description, used, limit, unit, resetsIn, history, upgradeLabel, onUpgrade, variant, className, }: QuotaEmptyProps): React.JSX.Element;
