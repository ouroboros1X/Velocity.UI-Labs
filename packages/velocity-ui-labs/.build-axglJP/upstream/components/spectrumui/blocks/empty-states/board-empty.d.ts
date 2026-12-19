import * as React from 'react';
export type BoardEmptyVariant = 'Board' | 'Column';
export interface BoardCard {
    id: string;
    title: string;
    tag: string;
}
export interface BoardColumn {
    id: string;
    name: string;
    cards: BoardCard[];
}
export interface BoardEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    columns?: BoardColumn[];
    /** Which column starts empty. It is the one the block is really about. */
    emptyColumnId?: string;
    addLabel?: string;
    onMove?: (cardId: string, toColumnId: string) => void;
    variant?: BoardEmptyVariant;
    className?: string;
}
export declare function BoardEmpty({ panelTitle, title, description, columns, emptyColumnId, addLabel, onMove, variant, className, }: BoardEmptyProps): React.JSX.Element;
