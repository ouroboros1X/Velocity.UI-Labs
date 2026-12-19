import type { ToolCall } from "./types.js";
export type ToolChipsVariant = 'Row' | 'Stack';
export interface ToolChipsProps {
    calls: ToolCall[];
    variant?: ToolChipsVariant;
    className?: string;
}
export declare function ToolChips({ calls, variant, className }: ToolChipsProps): import("react").JSX.Element;
export default ToolChips;
