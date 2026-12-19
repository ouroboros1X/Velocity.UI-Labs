export type ApprovalDecision = 'approved' | 'rejected';
export interface ApprovalCardProps {
    title?: string;
    description?: string;
    meta?: string;
    approveLabel?: string;
    rejectLabel?: string;
    decision?: ApprovalDecision | null;
    onDecide?: (decision: ApprovalDecision) => void;
    className?: string;
}
export declare function ApprovalCard({ title, description, meta, approveLabel, rejectLabel, decision: decisionProp, onDecide, className, }: ApprovalCardProps): import("react").JSX.Element;
export default ApprovalCard;
