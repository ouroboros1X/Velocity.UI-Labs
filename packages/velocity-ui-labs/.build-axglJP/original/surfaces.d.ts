import { type ReactNode } from "react";
export declare function DisclosureAccordion({ items, variant, indicator, defaultOpen }: {
    items: {
        id: string;
        title: string;
        content: ReactNode;
        disabled?: boolean;
    }[];
    variant?: "line" | "card" | "filled" | "ghost";
    indicator?: "chevron" | "plus";
    defaultOpen?: string;
}): import("react").JSX.Element;
type Status = "pending" | "failed" | "success" | "in-progress" | "in-review" | "submitted" | "expired";
export declare function StatusBadge({ status, label }: {
    status: Status;
    label?: string;
}): import("react").JSX.Element;
export declare function LoadingSpinner({ size, show, label, children }: {
    size?: "small" | "medium" | "large";
    show?: boolean;
    label?: string;
    children?: ReactNode;
}): import("react").JSX.Element | null;
export declare function AnimatedAlert({ title, children, tone, onDismiss }: {
    title: string;
    children?: ReactNode;
    tone?: "info" | "success" | "warning" | "error";
    onDismiss?: () => void;
}): import("react").JSX.Element | null;
export declare function ActionButton({ appearance, busy, busyLabel, icon, children, disabled, className, ...props }: React.ComponentProps<"button"> & {
    appearance?: "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "gradient";
    busy?: boolean;
    busyLabel?: string;
    icon?: ReactNode;
}): import("react").JSX.Element;
export declare function AnimatedDrawerPanel({ title, description, trigger, children, side }: {
    title: string;
    description: string;
    trigger?: ReactNode;
    children: ReactNode;
    side?: "bottom" | "top" | "left" | "right";
}): import("react").JSX.Element;
export declare function ProfileMenu({ name, detail, avatar, actions }: {
    name: string;
    detail?: string;
    avatar?: string;
    actions: {
        id: string;
        label: string;
        onSelect: () => void;
        disabled?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function ImageLightbox({ images, title }: {
    images: {
        src: string;
        alt: string;
        width: number;
        height: number;
    }[];
    title?: string;
}): import("react").JSX.Element | null;
export declare function CyclingCardDeck({ cards, label, onCardChange }: {
    cards: {
        id: string;
        title: string;
        detail?: string;
        artwork?: ReactNode;
    }[];
    label?: string;
    onCardChange?: (id: string) => void;
}): import("react").JSX.Element | null;
export declare function AnimatedLineChart({ values, label, color }: {
    values: number[];
    label: string;
    color?: string;
}): import("react").JSX.Element;
export declare function EventBadge3D({ event, name, role, number, onFlip }: {
    event: string;
    name: string;
    role?: string;
    number?: string;
    onFlip?: (back: boolean) => void;
}): import("react").JSX.Element;
export declare function FeatureCard({ title, description, media, children, action, variant }: {
    title: string;
    description?: string;
    media?: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
    variant?: "default" | "muted" | "outline";
}): import("react").JSX.Element;
export declare function CardCollection({ cards }: {
    cards: (React.ComponentProps<typeof FeatureCard> & {
        id: string;
    })[];
}): import("react").JSX.Element;
export declare function CardActionLink({ href, children }: {
    href: string;
    children: ReactNode;
}): import("react").JSX.Element;
export {};
