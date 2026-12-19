import * as React from "react";
export declare function Trace({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function TraceLine({ status, className, ...props }: React.ComponentProps<"div"> & {
    status?: "running" | "error" | "pending";
}): React.JSX.Element;
export declare function TraceIcon({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export declare function TraceTitle({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export declare function TraceDescription({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export declare function TraceCollapsible({ open, defaultOpen, onOpenChange, children, ...props }: Omit<React.ComponentProps<"div">, "onChange"> & {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}): React.JSX.Element;
export declare function TraceCollapsibleTrigger({ onClick, ...props }: React.ComponentProps<"button">): React.JSX.Element;
export declare function TraceCollapsibleContent(props: React.ComponentProps<"div">): React.JSX.Element;
