export interface ConversationEntry {
    id: string;
    title: string;
    group: string;
    pinned?: boolean;
}
export type ConversationListVariant = 'Default' | 'Compact';
export interface ConversationListProps {
    conversations: ConversationEntry[];
    activeId?: string;
    onSelect?: (id: string) => void;
    onTogglePin?: (id: string) => void;
    variant?: ConversationListVariant;
    className?: string;
}
export declare function ConversationList({ conversations, activeId: activeProp, onSelect, onTogglePin, variant, className, }: ConversationListProps): import("react").JSX.Element;
export default ConversationList;
