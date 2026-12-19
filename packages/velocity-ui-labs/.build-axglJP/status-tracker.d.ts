export interface TrackerStage {
    id: string;
    label: string;
}
export type StatusTrackerVariant = 'Default' | 'Minimal';
export interface StatusTrackerProps {
    stages: TrackerStage[];
    activeIndex: number;
    progress?: number;
    detail?: string;
    variant?: StatusTrackerVariant;
    className?: string;
}
export declare function StatusTracker({ stages, activeIndex, progress, detail, variant, className, }: StatusTrackerProps): import("react").JSX.Element;
export default StatusTracker;
