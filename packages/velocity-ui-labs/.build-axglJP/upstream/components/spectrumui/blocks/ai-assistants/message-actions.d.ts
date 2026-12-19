import type { MessageFeedback } from "./types.js";
export type MessageActionsVariant = 'Ghost' | 'Pill';
export interface MessageActionsProps {
    content?: string;
    feedback?: MessageFeedback | null;
    onCopy?: (content: string) => void;
    onRegenerate?: () => void;
    onFeedback?: (feedback: MessageFeedback | null) => void;
    onBranch?: () => void;
    variant?: MessageActionsVariant;
    className?: string;
}
export declare function MessageActions({ content, feedback: feedbackProp, onCopy, onRegenerate, onFeedback, onBranch, variant, className, }: MessageActionsProps): import("react").JSX.Element;
export default MessageActions;
