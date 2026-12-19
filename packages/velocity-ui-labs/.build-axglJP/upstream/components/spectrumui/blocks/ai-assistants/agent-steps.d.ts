import type { ToolCall } from "./types.js";
export type AgentStepsVariant = 'Default' | 'Compact';
export interface AgentStepsProps {
    steps: ToolCall[];
    variant?: AgentStepsVariant;
    className?: string;
}
export declare function AgentSteps({ steps, variant, className }: AgentStepsProps): import("react").JSX.Element;
export default AgentSteps;
