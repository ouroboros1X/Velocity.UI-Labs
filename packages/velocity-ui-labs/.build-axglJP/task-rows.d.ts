export type TaskStatus = 'queued' | 'running' | 'completed' | 'failed';
export interface TaskRow {
    id: string;
    title: string;
    detail?: string;
    status: TaskStatus;
    note?: string;
}
export type TaskRowsVariant = 'Default' | 'Compact';
export interface TaskRowsProps {
    tasks: TaskRow[];
    variant?: TaskRowsVariant;
    className?: string;
}
export declare function TaskRows({ tasks, variant, className }: TaskRowsProps): import("react").JSX.Element;
export default TaskRows;
