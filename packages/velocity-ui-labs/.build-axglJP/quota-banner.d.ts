export type QuotaBannerVariant = 'Banner' | 'Compact';
export interface QuotaBannerProps {
    used: number;
    limit: number;
    resetsInSeconds?: number;
    upgradeLabel?: string;
    onUpgrade?: () => void;
    variant?: QuotaBannerVariant;
    className?: string;
}
export declare function QuotaBanner({ used, limit, resetsInSeconds, upgradeLabel, onUpgrade, variant, className, }: QuotaBannerProps): import("react").JSX.Element;
export default QuotaBanner;
