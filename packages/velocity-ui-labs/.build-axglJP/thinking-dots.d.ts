export type ThinkingDotsVariant = 'Dots' | 'Bar';
export interface ThinkingDotsProps {
    label?: string;
    variant?: ThinkingDotsVariant;
    className?: string;
}
export declare function ThinkingDots({ label, variant, className, }: ThinkingDotsProps): import("react").JSX.Element;
export default ThinkingDots;
