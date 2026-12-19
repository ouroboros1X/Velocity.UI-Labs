import * as React from 'react';
export type UploadEmptyVariant = 'Dropzone' | 'Compact' | 'Uploading';
export interface UploadEmptyProps {
    panelTitle?: string;
    title?: string;
    description?: string;
    accept?: string;
    maxLabel?: string;
    browseLabel?: string;
    onFiles?: (files: File[]) => void;
    variant?: UploadEmptyVariant;
    className?: string;
}
export declare function UploadEmpty({ panelTitle, title, description, accept, maxLabel, browseLabel, onFiles, variant, className, }: UploadEmptyProps): React.JSX.Element;
