import { type ReactNode } from "react";
export declare function SignInCard({ title, onSubmit, providers, signUpHref }: {
    title?: string;
    onSubmit: (values: {
        email: string;
        password: string;
    }) => void | Promise<void>;
    providers?: {
        id: string;
        label: string;
        onSelect: () => void;
    }[];
    signUpHref?: string;
}): import("react").JSX.Element;
export declare function FeedbackCardForm({ question, onSubmit }: {
    question?: string;
    onSubmit: (feedback: {
        rating: number;
        comment: string;
    }) => void | Promise<void>;
}): import("react").JSX.Element;
export interface KanbanTask {
    id: string;
    title: string;
    description?: string;
    tags?: string[];
    assignee?: string;
}
export interface KanbanColumn {
    id: string;
    title: string;
    tasks: KanbanTask[];
}
export declare function KanbanBoard({ initialColumns, columns, onMove, onAdd }: {
    initialColumns?: KanbanColumn[];
    columns?: KanbanColumn[];
    onMove?: (taskId: string, columnId: string) => void;
    onAdd?: (columnId: string) => void;
}): import("react").JSX.Element;
export interface MultiSelectOption {
    value: string;
    label: string;
    group?: string;
    disabled?: boolean;
}
export declare function MultipleSelector({ label, options, defaultValue, value, onValueChange, onSearch, creatable, maxSelected, disabled }: {
    label: string;
    options?: MultiSelectOption[];
    defaultValue?: MultiSelectOption[];
    value?: MultiSelectOption[];
    onValueChange?: (value: MultiSelectOption[]) => void;
    onSearch?: (query: string, signal: AbortSignal) => Promise<MultiSelectOption[]>;
    creatable?: boolean;
    maxSelected?: number;
    disabled?: boolean;
}): import("react").JSX.Element;
export interface StackToast {
    id: string;
    title: string;
    description?: string;
    status?: "neutral" | "info" | "loading" | "success" | "error";
    duration?: number;
    action?: {
        label: string;
        onSelect: () => void;
    };
}
export declare function ToastStack({ initialToasts, toasts, onDismiss, maxVisible, children }: {
    initialToasts?: StackToast[];
    toasts?: StackToast[];
    onDismiss?: (id: string) => void;
    maxVisible?: number;
    children?: ReactNode;
}): import("react").JSX.Element;
