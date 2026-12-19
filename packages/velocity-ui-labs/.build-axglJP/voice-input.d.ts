export type VoiceInputState = 'idle' | 'recording' | 'processing';
export interface VoiceInputProps {
    state?: VoiceInputState;
    onStart?: () => void;
    onConfirm?: () => void;
    onCancel?: () => void;
    className?: string;
}
export declare function VoiceInput({ state: stateProp, onStart, onConfirm, onCancel, className, }: VoiceInputProps): import("react").JSX.Element;
export default VoiceInput;
