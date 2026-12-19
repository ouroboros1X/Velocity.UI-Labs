/**
 * Spectrum UI — AvatarStack
 *
 * An overlapping avatar row that fans apart on hover. Hovering or focusing a
 * single avatar lifts it and springs a name tooltip in above it; a "+N" pill
 * expands the hidden members one by one with a stagger and morphs into a
 * collapse button. Fully keyboard operable with roving focus, honors
 * prefers-reduced-motion, and announces itself as a labelled group.
 *
 * Dependencies: framer-motion, @/lib/utils
 *
 * @example
 * <AvatarStack
 *   items={[{ name: "Ada Lovelace" }, { name: "Alan Turing" }]}
 *   onAvatarClick={(item) => openProfile(item)}
 * />
 */
import React from "react";
export interface AvatarItem {
    /** Person's display name; also used for the tooltip and initials fallback */
    name: string;
    /** Optional image URL; initials derived from the name are shown when omitted */
    src?: string;
}
export interface AvatarStackProps {
    /** People to render; the first `max` are visible, the rest sit behind "+N" */
    items: AvatarItem[];
    /** Number of avatars shown before overflowing into the "+N" pill. Default 4 */
    max?: number;
    /** Avatar diameter: 28, 36 or 44px. Default "md" */
    size?: "sm" | "md" | "lg";
    /** Whether the "+N" pill expands the hidden avatars on click. Default true */
    expandable?: boolean;
    /** Fires when an avatar is clicked or activated with Enter/Space */
    onAvatarClick?: (item: AvatarItem, index: number) => void;
    /** Additional classes merged onto the group container */
    className?: string;
}
export declare function AvatarStack({ items, max, size, expandable, onAvatarClick, className, }: AvatarStackProps): React.JSX.Element;
