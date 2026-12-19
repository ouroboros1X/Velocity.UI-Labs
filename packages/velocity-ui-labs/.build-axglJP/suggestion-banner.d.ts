export type SuggestionState = 'open' | 'applied' | 'dismissed';
export type SuggestionBannerVariant = 'Inline' | 'Floating';
export interface SuggestionBannerProps {
    suggestion?: string;
    detail?: string;
    applyLabel?: string;
    state?: SuggestionState;
    onApply?: () => void;
    onDismiss?: () => void;
    variant?: SuggestionBannerVariant;
    className?: string;
}
export declare function SuggestionBanner({ suggestion, detail, applyLabel, state: stateProp, onApply, onDismiss, variant, className, }: SuggestionBannerProps): import("react").JSX.Element | null;
export default SuggestionBanner;
