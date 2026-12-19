export type InlineEditPhase = 'selected' | 'reviewing' | 'accepted';
export interface InlineEditProps {
    before: string;
    selection: string;
    after: string;
    suggestion: string;
    actionLabel?: string;
    phase?: InlineEditPhase;
    onAccept?: () => void;
    onReject?: () => void;
    className?: string;
}
export declare function InlineEdit({ before, selection, after, suggestion, actionLabel, phase: phaseProp, onAccept, onReject, className, }: InlineEditProps): import("react").JSX.Element;
export default InlineEdit;
