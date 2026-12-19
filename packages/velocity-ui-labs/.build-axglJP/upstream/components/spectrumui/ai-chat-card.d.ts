import * as React from "react";
export interface AIChatCardProps {
    title?: string;
    subtitle?: string;
    greeting?: string;
    prompt?: string;
    /** Prompts the composer types out on a loop. */
    prompts?: string[];
    /** Turn the prompt-typing animation off. */
    autoType?: boolean;
    placeholder?: string;
    icon?: React.ReactNode;
    onSend?: (message: string) => void;
    onReset?: () => void;
    onAttach?: () => void;
    className?: string;
}
export declare function AIChatCard({ title, subtitle, greeting, prompt, prompts, autoType, placeholder, icon, onSend, onReset, onAttach, className, }: AIChatCardProps): React.JSX.Element;
