import * as React from 'react';
export type ProjectEmptyVariant = 'Templates' | 'Checklist' | 'Minimal';
export interface ProjectTemplate {
    id: string;
    name: string;
    detail: string;
    icon: React.ReactNode;
}
export interface SetupStep {
    id: string;
    label: string;
    detail: string;
}
export interface ProjectEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    templates?: ProjectTemplate[];
    steps?: SetupStep[];
    createLabel?: string;
    docsLabel?: string;
    onCreate?: (templateId: string | null) => void;
    variant?: ProjectEmptyVariant;
    className?: string;
}
export declare function ProjectEmpty({ panelTitle, title, description, templates, steps, createLabel, docsLabel, onCreate, variant, className, }: ProjectEmptyProps): React.JSX.Element;
