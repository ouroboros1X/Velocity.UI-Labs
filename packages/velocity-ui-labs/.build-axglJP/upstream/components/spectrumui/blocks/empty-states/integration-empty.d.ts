import * as React from 'react';
export type IntegrationEmptyVariant = 'Catalog' | 'Featured' | 'Minimal';
export interface Connector {
    id: string;
    name: string;
    kind: string;
    /** A drawn mark on a 24-grid. Never ship someone else's trademark in a block. */
    mark: React.ReactNode;
}
export interface IntegrationEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    connectors?: Connector[];
    browseLabel?: string;
    onConnect?: (id: string) => void;
    variant?: IntegrationEmptyVariant;
    className?: string;
}
export declare function IntegrationEmpty({ panelTitle, title, description, connectors, browseLabel, onConnect, variant, className, }: IntegrationEmptyProps): React.JSX.Element;
