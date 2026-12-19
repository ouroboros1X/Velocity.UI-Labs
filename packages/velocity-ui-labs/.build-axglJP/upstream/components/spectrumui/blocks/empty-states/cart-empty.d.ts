import * as React from 'react';
export type CartEmptyVariant = 'Recent' | 'Minimal';
export interface CartProduct {
    id: string;
    name: string;
    detail: string;
    price: number;
}
export interface CartEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    /** What the reader was looking at. An empty cart with no way back is a dead end. */
    products?: CartProduct[];
    currency?: string;
    shopLabel?: string;
    onAdd?: (id: string) => void;
    variant?: CartEmptyVariant;
    className?: string;
}
export declare function CartEmpty({ panelTitle, title, description, products, currency, shopLabel, onAdd, variant, className, }: CartEmptyProps): React.JSX.Element;
