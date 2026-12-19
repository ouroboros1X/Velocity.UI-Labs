export interface PlanStep {
    id: string;
    title: string;
    detail?: string;
}
export type AgentPlanVariant = 'Default' | 'Compact';
export interface AgentPlanProps {
    title?: string;
    steps: PlanStep[];
    runLabel?: string;
    onRun?: (enabledStepIds: string[]) => void;
    variant?: AgentPlanVariant;
    className?: string;
}
export declare function AgentPlan({ title, steps, runLabel, onRun, variant, className, }: AgentPlanProps): import("react").JSX.Element;
export default AgentPlan;
