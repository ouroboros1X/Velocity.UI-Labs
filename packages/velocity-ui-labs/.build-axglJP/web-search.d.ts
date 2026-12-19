export interface SearchResult {
    id: string;
    title: string;
    domain: string;
    snippet?: string;
    state?: 'reading' | 'read' | 'idle';
}
export type WebSearchVariant = 'Default' | 'Compact';
export interface WebSearchProps {
    query: string;
    results: SearchResult[];
    moreCount?: number;
    variant?: WebSearchVariant;
    className?: string;
}
export declare function WebSearch({ query, results, moreCount, variant, className, }: WebSearchProps): import("react").JSX.Element;
export default WebSearch;
