import { type ReactNode } from "react";
type Surface = {
    children: ReactNode;
    className?: string;
};
export declare function PerspectiveCard({ children, className, depth }: Surface & {
    depth?: number;
}): import("react").JSX.Element;
export declare function WobblePanel({ children, className }: Surface): import("react").JSX.Element;
export declare function HolographicPass({ children, className }: Surface): import("react").JSX.Element;
export {};
