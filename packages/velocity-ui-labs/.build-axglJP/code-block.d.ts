export type CodeBlockVariant = 'Default' | 'Numbered';
export interface CodeBlockProps {
    code: string;
    filename?: string;
    language?: string;
    collapsedLines?: number;
    variant?: CodeBlockVariant;
    className?: string;
}
export declare function CodeBlock({ code, filename, language, collapsedLines, variant, className, }: CodeBlockProps): import("react").JSX.Element;
export default CodeBlock;
