export interface DiffLine {
    type: 'context' | 'add' | 'remove';
    text: string;
}
export interface FileDiff {
    id: string;
    path: string;
    additions: number;
    deletions: number;
    lines: DiffLine[];
}
export type DiffViewVariant = 'Default' | 'Summary';
export interface DiffViewProps {
    diffs: FileDiff[];
    onAccept?: (id: string) => void;
    onReject?: (id: string) => void;
    variant?: DiffViewVariant;
    className?: string;
}
export declare function DiffView({ diffs, onAccept, onReject, variant, className }: DiffViewProps): import("react").JSX.Element;
export default DiffView;
