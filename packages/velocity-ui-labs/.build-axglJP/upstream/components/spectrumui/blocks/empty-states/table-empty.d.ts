import * as React from 'react';
export type TableEmptyVariant = 'Overlay' | 'Inline' | 'Loading';
export interface TableColumn {
    id: string;
    label: string;
    align?: 'left' | 'right';
    width?: string;
}
export interface TableRowSeed {
    id: string;
    cells: string[];
}
export interface TableEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    columns?: TableColumn[];
    /** Rows the demo inserts, one per press, so the empty state can be left. */
    seedRows?: TableRowSeed[];
    addLabel?: string;
    importLabel?: string;
    onAdd?: () => void;
    variant?: TableEmptyVariant;
    className?: string;
}
export declare function TableEmpty({ panelTitle, title, description, columns, seedRows, addLabel, importLabel, onAdd, variant, className, }: TableEmptyProps): React.JSX.Element;
