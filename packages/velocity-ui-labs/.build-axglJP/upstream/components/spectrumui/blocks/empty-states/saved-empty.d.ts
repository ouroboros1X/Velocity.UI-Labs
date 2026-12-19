import * as React from 'react';
export type SavedEmptyVariant = 'Teach' | 'Minimal';
export interface SavableItem {
    id: string;
    title: string;
    meta: string;
}
export interface SavedEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** Rows the reader can actually save, so the gesture is taught by doing it. */
    items?: SavableItem[];
    browseLabel?: string;
    onSave?: (id: string, saved: boolean) => void;
    variant?: SavedEmptyVariant;
    className?: string;
}
export declare function SavedEmpty({ panelTitle, title, description, items, browseLabel, onSave, variant, className, }: SavedEmptyProps): React.JSX.Element;
