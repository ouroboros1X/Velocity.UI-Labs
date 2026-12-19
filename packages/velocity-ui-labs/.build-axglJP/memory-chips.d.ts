export interface MemoryItem {
    id: string;
    fact: string;
}
export type MemoryChipsVariant = 'Panel' | 'Row';
export interface MemoryChipsProps {
    memories: MemoryItem[];
    title?: string;
    onRemove?: (id: string) => void;
    onAdd?: () => void;
    variant?: MemoryChipsVariant;
    className?: string;
}
export declare function MemoryChips({ memories: memoriesProp, title, onRemove, onAdd, variant, className, }: MemoryChipsProps): import("react").JSX.Element;
export default MemoryChips;
