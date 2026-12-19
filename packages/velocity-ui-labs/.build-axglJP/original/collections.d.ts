import { type ReactNode } from "react";
import type { DateRange } from "react-day-picker";
import { type DataGridColumn } from "./controls.js";
type Item = {
    id: string;
    title: string;
    content: ReactNode;
    image?: string;
};
type Items = {
    items: Item[];
    label: string;
};
type Links = {
    links: {
        label: string;
        href: string;
    }[];
    label: string;
};
export declare function RangeCalendar({ label, defaultRange, onRangeChange }: {
    label: string;
    defaultRange?: DateRange;
    onRangeChange?: (range: DateRange | undefined) => void;
}): import("react").JSX.Element;
export declare function FilterableDataTable<T>({ rows, columns, getRowId, searchText, label, pageSize }: {
    rows: T[];
    columns: DataGridColumn<T>[];
    getRowId: (row: T) => string;
    searchText: (row: T) => string;
    label: string;
    pageSize?: number;
}): import("react").JSX.Element;
export declare function SlidingTabs({ items, label }: Items): import("react").JSX.Element;
export declare function AvatarTooltips({ items, label }: Items): import("react").JSX.Element;
export declare function TooltipCard({ title, children, trigger }: {
    title: string;
    children: ReactNode;
    trigger: string;
}): import("react").JSX.Element;
export declare function AnimatedModal({ title, description, children, trigger }: {
    title: string;
    description: string;
    children: ReactNode;
    trigger: string;
}): import("react").JSX.Element;
export declare function ExpandableCards({ items, label }: Items): import("react").JSX.Element;
export declare function SlideCarousel({ items, label, loop }: Items & {
    loop?: boolean;
}): import("react").JSX.Element | null;
export declare function StoryRail({ items, label }: Items): import("react").JSX.Element;
export declare function AsyncActionButton({ action, children, disabled }: {
    action: () => Promise<void>;
    children: ReactNode;
    disabled?: boolean;
}): import("react").JSX.Element;
export declare function ButtonPalette({ actions }: {
    actions: {
        id: string;
        label: string;
        style?: "solid" | "outline" | "soft" | "rounded";
        onClick: () => void;
        disabled?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function RegistrationForm({ onRegister }: {
    onRegister: (data: {
        name: string;
        email: string;
        password: string;
    }) => Promise<void>;
}): import("react").JSX.Element;
export declare function OrbitLoader({ label }: {
    label?: string;
}): import("react").JSX.Element;
export declare function ToastAction({ label, message, duration }: {
    label: string;
    message: string;
    duration?: number;
}): import("react").JSX.Element;
export declare function DropdownNavbar({ groups, label }: {
    groups: ({
        title: string;
    } & Pick<Links, "links">)[];
    label: string;
}): import("react").JSX.Element;
export declare function FloatingNavbar({ links, label }: Links): import("react").JSX.Element;
export declare function ResizableNavbar({ links, label }: Links): import("react").JSX.Element;
export declare function CollapsibleNavigation({ links, label }: Links): import("react").JSX.Element;
export {};
