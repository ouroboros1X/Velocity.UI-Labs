import { type ReactNode } from "react";
type Text = {
    text: string;
};
type Sequence = {
    words: string[];
    interval?: number;
};
export declare function FlipWords(props: Sequence): import("react").JSX.Element;
export declare function BoxedWordFlip(props: Sequence): import("react").JSX.Element;
export declare function StableWordFlip(props: Sequence): import("react").JSX.Element;
export declare function SplitFlapText(props: Sequence): import("react").JSX.Element;
export declare function TypewriterText({ text, delay }: Text & {
    delay?: number;
}): import("react").JSX.Element;
export declare function TerminalPlayback({ lines, delay }: {
    lines: string[];
    delay?: number;
}): import("react").JSX.Element;
export declare function DecodingText({ text }: Text): import("react").JSX.Element;
export declare function WordReveal({ text }: Text): import("react").JSX.Element;
export declare function SpectrumLetters({ text }: Text): import("react").JSX.Element;
export declare function ShimmerText({ text }: Text): import("react").JSX.Element;
export declare function UnderlinedText({ text }: Text): import("react").JSX.Element;
export declare function HighlightText({ text }: Text): import("react").JSX.Element;
export declare function AnnotatedText({ text, label }: Text & {
    label: string;
}): import("react").JSX.Element;
export declare function CursorText({ text }: Text): import("react").JSX.Element;
export declare function TextComparison({ before, after }: {
    before: string;
    after: string;
}): import("react").JSX.Element;
export declare function HoverCover({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function CanvasHeading({ text, color }: Text & {
    color?: string;
}): import("react").JSX.Element;
export declare function PromptInput({ placeholders, onSubmit }: {
    placeholders: string[];
    onSubmit: (text: string) => void;
}): import("react").JSX.Element;
export declare function FluidSearch({ label, onSearch }: {
    label: string;
    onSearch: (query: string) => void;
}): import("react").JSX.Element;
export declare function StepLoader({ steps, interval }: {
    steps: string[];
    interval?: number;
}): import("react").JSX.Element;
export declare function KeyDisplay({ keys, onKey }: {
    keys: string[];
    onKey?: (key: string) => void;
}): import("react").JSX.Element;
export {};
