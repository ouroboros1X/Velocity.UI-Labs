import * as React from 'react';
export type AccessEmptyVariant = 'Request' | 'Requested' | 'Admin';
export interface AccessOwner {
    name: string;
    role: string;
    src: string;
}
export interface AccessEmptyProps {
    panelTitle?: string;
    resource?: string;
    title?: string;
    description?: string;
    owner?: AccessOwner;
    requestLabel?: string;
    switchLabel?: string;
    onRequest?: () => void;
    variant?: AccessEmptyVariant;
    className?: string;
}
export declare function AccessEmpty({ panelTitle, resource, title, description, owner, requestLabel, switchLabel, onRequest, variant, className, }: AccessEmptyProps): React.JSX.Element;
