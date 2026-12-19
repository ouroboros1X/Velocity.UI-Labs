export type LoadingStateVariant = "Drive" | "Dots" | "Orbit";
export interface LoadingStateProps {
    label?: string;
    variant?: LoadingStateVariant;
    className?: string;
}
export declare function LoadingState({ label, variant, className, }: LoadingStateProps): import("react").JSX.Element;
export default LoadingState;
