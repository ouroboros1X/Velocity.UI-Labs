import type { ReasoningStep } from "./types.js";
export type ReasoningTraceVariant = "Steps" | "Reasoning";
export interface ReasoningTraceProps {
    steps: ReasoningStep[];
    status: "thinking" | "complete";
    durationMs?: number;
    variant?: ReasoningTraceVariant;
    defaultOpen?: boolean;
    className?: string;
}
export declare function ReasoningTrace({ steps, status, durationMs, variant, defaultOpen, className, }: ReasoningTraceProps): import("react").JSX.Element;
export default ReasoningTrace;
