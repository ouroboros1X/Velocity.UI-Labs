import type { Citation, SuggestedPrompt } from "./types.js";
export type StreamingTextVariant = 'Answer' | 'Sources';
export interface StreamingTextProps {
    text: string;
    streaming?: boolean;
    citations?: Citation[];
    followUps?: SuggestedPrompt[];
    onFollowUp?: (prompt: SuggestedPrompt) => void;
    variant?: StreamingTextVariant;
    className?: string;
}
export declare function StreamingText({ text, streaming, citations, followUps, onFollowUp, variant, className, }: StreamingTextProps): import("react").JSX.Element;
export default StreamingText;
