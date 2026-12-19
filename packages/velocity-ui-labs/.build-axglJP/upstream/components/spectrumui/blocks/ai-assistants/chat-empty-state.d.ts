import type { SuggestedPrompt } from "./types.js";
export type ChatEmptyStateVariant = 'Default' | 'Centered';
export interface ChatEmptyStateProps {
    title?: string;
    subtitle?: string;
    prompts?: SuggestedPrompt[];
    onSelectPrompt?: (prompt: SuggestedPrompt) => void;
    variant?: ChatEmptyStateVariant;
    className?: string;
}
export declare function ChatEmptyState({ title, subtitle, prompts, onSelectPrompt, variant, className, }: ChatEmptyStateProps): import("react").JSX.Element;
export default ChatEmptyState;
