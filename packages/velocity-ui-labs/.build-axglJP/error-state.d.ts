export type ErrorStateVariant = 'Card' | 'Inline';
export interface ErrorStateProps {
    title?: string;
    message?: string;
    retryLabel?: string;
    retrying?: boolean;
    onRetry?: () => void;
    variant?: ErrorStateVariant;
    className?: string;
}
export declare function ErrorState({ title, message, retryLabel, retrying: retryingProp, onRetry, variant, className, }: ErrorStateProps): import("react").JSX.Element;
export default ErrorState;
