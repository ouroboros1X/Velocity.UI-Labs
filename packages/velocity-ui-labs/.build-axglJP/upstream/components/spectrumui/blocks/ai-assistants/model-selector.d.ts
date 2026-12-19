import type { ModelOption } from "./types.js";
export type ModelSelectorVariant = 'List' | 'Segmented';
export interface ModelSelectorProps {
    models: ModelOption[];
    value?: string;
    onChange?: (id: string) => void;
    variant?: ModelSelectorVariant;
    className?: string;
}
export declare function ModelSelector({ models, value: valueProp, onChange, variant, className, }: ModelSelectorProps): import("react").JSX.Element;
export default ModelSelector;
