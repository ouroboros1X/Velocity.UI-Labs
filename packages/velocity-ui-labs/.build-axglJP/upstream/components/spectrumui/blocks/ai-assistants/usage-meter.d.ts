import type { UsageState } from "./types.js";
export type UsageMeterVariant = 'Bar' | 'Inline';
export interface UsageMeterProps {
    usage: UsageState;
    variant?: UsageMeterVariant;
    className?: string;
}
export declare function UsageMeter({ usage, variant, className }: UsageMeterProps): import("react").JSX.Element;
export default UsageMeter;
