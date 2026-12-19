import type { Citation } from "./types.js";
export type CitationSourcesVariant = 'Inline' | 'Footnotes';
export interface CitationSourcesProps {
    text: string;
    citations: Citation[];
    variant?: CitationSourcesVariant;
    className?: string;
}
export declare function CitationSources({ text, citations, variant, className, }: CitationSourcesProps): import("react").JSX.Element;
export default CitationSources;
