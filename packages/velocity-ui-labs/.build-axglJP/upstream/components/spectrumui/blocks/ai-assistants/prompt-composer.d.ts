import type { Attachment, ModelOption } from "./types.js";
export type PromptComposerVariant = 'Default' | 'Minimal';
export interface PromptComposerProps {
    placeholder?: string;
    models?: ModelOption[];
    defaultModelId?: string;
    attachments?: Attachment[];
    onRemoveAttachment?: (id: string) => void;
    onAttach?: () => void;
    onSend?: (text: string, modelId?: string) => void;
    onStop?: () => void;
    isGenerating?: boolean;
    maxLength?: number;
    variant?: PromptComposerVariant;
    className?: string;
}
export declare function PromptComposer({ placeholder, models, defaultModelId, attachments, onRemoveAttachment, onAttach, onSend, onStop, isGenerating, maxLength, variant, className, }: PromptComposerProps): import("react").JSX.Element;
export default PromptComposer;
