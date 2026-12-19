import * as React from 'react';
export type SearchEmptyVariant = 'Suggestions' | 'Scoped' | 'Minimal';
export interface SearchHit {
    title: string;
    path: string;
}
export interface SearchEmptyProps {
    panelTitle?: string;
    /** The term the reader typed. Echo it — a "no results" with no query is a shrug. */
    query?: string;
    title?: string;
    /** The line after the echoed query. Keep it about what to do next. */
    description?: string;
    /** Terms that do return something. The first one is the one this demo resolves. */
    suggestions?: string[];
    results?: Record<string, SearchHit[]>;
    scopeLabel?: string;
    onSearch?: (term: string) => void;
    variant?: SearchEmptyVariant;
    className?: string;
}
export declare function SearchEmpty({ panelTitle, query, title, description, suggestions, results, scopeLabel, onSearch, variant, className, }: SearchEmptyProps): React.JSX.Element;
