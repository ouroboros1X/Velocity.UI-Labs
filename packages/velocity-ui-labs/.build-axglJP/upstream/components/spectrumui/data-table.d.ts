import * as React from 'react';
export type DataTableVariant = 'default' | 'bordered' | 'striped' | 'minimal' | 'panel';
export type DataTableDensity = 'compact' | 'default' | 'relaxed';
export type DataTableAlign = 'start' | 'center' | 'end';
export type DataTableSortDirection = 'asc' | 'desc';
export type DataTableValue = string | number | boolean | Date | null | undefined;
export interface DataTableSort {
    columnId: string;
    direction: DataTableSortDirection;
}
export interface DataTableColumn<T> {
    /** Stable key. Doubles as the property read off the row when `value` is absent. */
    id: string;
    header: React.ReactNode;
    /** Rendered cell. Falls back to the column's value, printed as text. */
    cell?: (row: T, index: number) => React.ReactNode;
    /** The comparable, searchable value behind a cell that renders markup. */
    value?: (row: T) => DataTableValue;
    align?: DataTableAlign;
    width?: number | string;
    sortable?: boolean;
    /** End-aligns the column and switches it to tabular figures so digits line up. */
    numeric?: boolean;
    /** Drop the column below this breakpoint instead of letting the table scroll. */
    hideBelow?: 'sm' | 'md' | 'lg';
    /** Renders this column's footer sum. Defaults to a grouped integer. */
    formatTotal?: (sum: number) => string;
    className?: string;
    headerClassName?: string;
}
export interface DataTableQuickFilterOption {
    value: string;
    label?: React.ReactNode;
}
export interface DataTableQuickFilter<T> {
    /** Column whose value the pills match against. */
    columnId: string;
    /** Accessible name for the pill group, e.g. "Filter by status". */
    label?: string;
    /** Read the matchable value off a row when the column's own value is not a plain string. */
    getValue?: (row: T) => string;
    /** Defaults to the distinct values of the column, in data order. */
    options?: DataTableQuickFilterOption[];
    allLabel?: string;
}
export interface DataTableSelectionContext<T> {
    ids: string[];
    rows: T[];
    clear: () => void;
    /** Sweep the selected rows out to the left, then fire `onDelete`. */
    remove: () => void;
}
export interface DataTableRowActionContext {
    /** Sweep this one row out, then fire `onDelete` with its id. */
    remove: () => void;
}
export interface DataTableProps<T> {
    data: readonly T[];
    columns: DataTableColumn<T>[];
    /** Stable identity per row. Selection and disclosure are keyed on it. */
    rowId: (row: T) => string;
    /** Names a row for screen readers, e.g. on its checkbox. Defaults to the first cell. */
    rowLabel?: (row: T) => string;
    variant?: DataTableVariant;
    density?: DataTableDensity;
    /** Sentence describing the table for screen readers. Never painted. */
    caption?: string;
    /** Heading at the start of the toolbar. */
    title?: React.ReactNode;
    /** Controls parked at the end of the toolbar. */
    toolbar?: React.ReactNode;
    searchable?: boolean;
    searchPlaceholder?: string;
    /** Override the haystack a query runs against. */
    searchText?: (row: T) => string;
    /** One-tap value pills at the end of the toolbar, with live counts. */
    quickFilter?: DataTableQuickFilter<T>;
    defaultSort?: DataTableSort | null;
    sort?: DataTableSort | null;
    onSortChange?: (sort: DataTableSort | null) => void;
    selectable?: boolean;
    defaultSelectedIds?: string[];
    selectedIds?: string[];
    onSelectedChange?: (ids: string[]) => void;
    /** Actions for the bar that rises over the rows once something is selected. */
    bulkActions?: (context: DataTableSelectionContext<T>) => React.ReactNode;
    /** Panel revealed under a row by a leading disclosure button. One at a time. */
    renderDetail?: (row: T) => React.ReactNode;
    /** Trailing cell, revealed on row hover and on keyboard focus. */
    rowActions?: (row: T, actions: DataTableRowActionContext) => React.ReactNode;
    /**
     * Fires once the removal animation has finished, with the ids that left.
     * Delete them from your own data here — the table has already cleared them
     * from the screen, so nothing flashes back in.
     */
    onDelete?: (ids: string[]) => void;
    /** Rows per page. Omit to render every row. */
    pageSize?: number;
    loading?: boolean;
    skeletonRows?: number;
    emptyState?: React.ReactNode;
    onRowClick?: (row: T) => void;
    /**
     * Arrow-key row cursor, Shift range selection and the ⌘A / ⌘C / Space
     * shortcuts. The grid takes one Tab stop and moves a ring instead of focus.
     */
    keyboardNavigation?: boolean;
    /** Copy the selected rows to the clipboard as TSV, ready to paste into a sheet. */
    clipboard?: boolean;
    /** Column ids to sum in a footer row that recounts as you filter. */
    totals?: string[];
    /** Drag a header's trailing edge to resize it; arrow keys do it too. */
    resizableColumns?: boolean;
    /** Keep the leading cells in place while the table scrolls sideways. */
    pinFirstColumn?: boolean;
    stickyHeader?: boolean;
    /** Caps the scroll area, e.g. `360` or `"60vh"`. Pairs with `stickyHeader`. */
    maxHeight?: number | string;
    /** Set false to drop the reorder, disclosure and selection motion. */
    animate?: boolean;
    className?: string;
}
export declare function DataTable<T>({ data, columns, rowId, rowLabel, variant, density, caption, title, toolbar, searchable, searchPlaceholder, searchText, quickFilter, defaultSort, sort: sortProp, onSortChange, selectable, defaultSelectedIds, selectedIds, onSelectedChange, bulkActions, renderDetail, rowActions, onDelete, pageSize, loading, skeletonRows, emptyState, onRowClick, keyboardNavigation, clipboard, totals, resizableColumns, pinFirstColumn, stickyHeader, maxHeight, animate, className, }: DataTableProps<T>): React.JSX.Element;
